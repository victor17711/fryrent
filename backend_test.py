"""
Comprehensive backend API tests for FRYRENT marketplace.
Tests pagination, slug system, company email updates, and auth flows.
"""
import requests
import json
from datetime import date, timedelta

# Backend URL from frontend/.env
BASE_URL = "https://database-4.preview.emergentagent.com/api"

# Test credentials
ADMIN_EMAIL = "admin@fryrent.md"
ADMIN_PASSWORD = "admin123"
CLIENT_EMAIL = "client@fryrent.md"
CLIENT_PASSWORD = "client123"
COMPANY_EMAIL = "premium@fryrent.md"
COMPANY_PASSWORD = "company123"

def print_test(name):
    """Print test name with formatting."""
    print(f"\n{'='*80}")
    print(f"TEST: {name}")
    print('='*80)

def print_result(success, message):
    """Print test result."""
    status = "✅ PASS" if success else "❌ FAIL"
    print(f"{status}: {message}")

def print_error(message, response=None):
    """Print error details."""
    print(f"❌ ERROR: {message}")
    if response:
        print(f"   Status: {response.status_code}")
        try:
            print(f"   Response: {response.json()}")
        except:
            print(f"   Response: {response.text[:200]}")

# ============================================================================
# Test 1: GET /api/cars with NO query params - paginated wrapper
# ============================================================================
def test_cars_pagination_default():
    print_test("GET /api/cars with NO query params - paginated wrapper")
    
    try:
        response = requests.get(f"{BASE_URL}/cars", timeout=10)
        
        if response.status_code != 200:
            print_error("Expected 200 status", response)
            return False
        
        data = response.json()
        
        # Check if it's a paginated response (dict with items, total, etc.)
        if not isinstance(data, dict):
            print_error(f"Expected dict, got {type(data)}")
            return False
        
        required_fields = ["items", "total", "page", "page_size", "total_pages"]
        missing = [f for f in required_fields if f not in data]
        if missing:
            print_error(f"Missing fields: {missing}")
            return False
        
        # Check items is a list
        if not isinstance(data["items"], list):
            print_error(f"items should be list, got {type(data['items'])}")
            return False
        
        # Check default page_size is 12
        if data["page_size"] != 12:
            print_error(f"Expected page_size=12, got {data['page_size']}")
            return False
        
        # Check items length <= page_size
        if len(data["items"]) > data["page_size"]:
            print_error(f"items length {len(data['items'])} > page_size {data['page_size']}")
            return False
        
        # Check page is 1
        if data["page"] != 1:
            print_error(f"Expected page=1, got {data['page']}")
            return False
        
        print_result(True, f"Paginated response OK: {len(data['items'])} items, total={data['total']}, page_size={data['page_size']}, total_pages={data['total_pages']}")
        return True, data
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Test 2: GET /api/cars?page=2&page_size=5 - pagination with params
# ============================================================================
def test_cars_pagination_custom():
    print_test("GET /api/cars?page=2&page_size=5 - custom pagination")
    
    try:
        response = requests.get(f"{BASE_URL}/cars?page=2&page_size=5", timeout=10)
        
        if response.status_code != 200:
            print_error("Expected 200 status", response)
            return False
        
        data = response.json()
        
        # Check paginated structure
        if not isinstance(data, dict) or "items" not in data:
            print_error("Expected paginated dict with items")
            return False
        
        # Check page_size is 5
        if data["page_size"] != 5:
            print_error(f"Expected page_size=5, got {data['page_size']}")
            return False
        
        # Check page is 2
        if data["page"] != 2:
            print_error(f"Expected page=2, got {data['page']}")
            return False
        
        # Check items length <= 5
        if len(data["items"]) > 5:
            print_error(f"items length {len(data['items'])} > page_size 5")
            return False
        
        # Check total_pages calculation
        expected_total_pages = max(1, (data["total"] + data["page_size"] - 1) // data["page_size"])
        if data["total_pages"] != expected_total_pages:
            print_error(f"total_pages calculation wrong: expected {expected_total_pages}, got {data['total_pages']}")
            return False
        
        print_result(True, f"Custom pagination OK: page={data['page']}, page_size={data['page_size']}, items={len(data['items'])}, total={data['total']}")
        return True
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Test 3: GET /api/cars?limit=200 - legacy mode (flat array)
# ============================================================================
def test_cars_legacy_limit():
    print_test("GET /api/cars?limit=200 - legacy mode (flat array)")
    
    try:
        response = requests.get(f"{BASE_URL}/cars?limit=200", timeout=10)
        
        if response.status_code != 200:
            print_error("Expected 200 status", response)
            return False
        
        data = response.json()
        
        # Check it's a list (not a dict with pagination)
        if not isinstance(data, list):
            print_error(f"Expected list for legacy mode, got {type(data)}")
            return False
        
        print_result(True, f"Legacy mode OK: returned flat array with {len(data)} items")
        return True
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Test 4: GET /api/cars/{slug} and GET /api/cars/{uuid} - both should work
# ============================================================================
def test_car_slug_and_uuid_lookup(first_test_data):
    print_test("GET /api/cars/{slug} and GET /api/cars/{uuid} - both should work")
    
    try:
        # Get a car from the first test
        if not first_test_data or not first_test_data[1].get("items"):
            print_error("No cars available from first test")
            return False
        
        car = first_test_data[1]["items"][0]
        car_id = car.get("id")
        car_slug = car.get("slug")
        
        if not car_id:
            print_error("Car has no id field")
            return False
        
        if not car_slug:
            print_error("Car has no slug field")
            return False
        
        print(f"Testing with car: id={car_id}, slug={car_slug}")
        
        # Test 1: GET by slug
        response_slug = requests.get(f"{BASE_URL}/cars/{car_slug}", timeout=10)
        if response_slug.status_code != 200:
            print_error(f"GET by slug failed", response_slug)
            return False
        
        car_by_slug = response_slug.json()
        
        # Test 2: GET by UUID
        response_uuid = requests.get(f"{BASE_URL}/cars/{car_id}", timeout=10)
        if response_uuid.status_code != 200:
            print_error(f"GET by UUID failed", response_uuid)
            return False
        
        car_by_uuid = response_uuid.json()
        
        # Both should return the same car
        if car_by_slug.get("id") != car_by_uuid.get("id"):
            print_error(f"Different cars returned: slug gave {car_by_slug.get('id')}, uuid gave {car_by_uuid.get('id')}")
            return False
        
        if car_by_slug.get("id") != car_id:
            print_error(f"Wrong car returned: expected {car_id}, got {car_by_slug.get('id')}")
            return False
        
        print_result(True, f"Both slug and UUID lookup work correctly for car {car_id}")
        return True, car_slug, car_id
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Test 5: POST /api/cars/{slug}/quote - quote calculation with slug
# ============================================================================
def test_car_quote_with_slug(slug_test_data):
    print_test("POST /api/cars/{slug}/quote - quote calculation")
    
    try:
        if not slug_test_data or len(slug_test_data) < 3:
            print_error("No slug data from previous test")
            return False
        
        car_slug = slug_test_data[1]
        
        # Calculate dates: 3 days from today
        start = date.today() + timedelta(days=1)
        end = start + timedelta(days=3)
        
        start_str = start.isoformat()
        end_str = end.isoformat()
        
        print(f"Requesting quote for {car_slug}: {start_str} to {end_str}")
        
        response = requests.post(
            f"{BASE_URL}/cars/{car_slug}/quote?start_date={start_str}&end_date={end_str}",
            timeout=10
        )
        
        if response.status_code != 200:
            print_error("Quote request failed", response)
            return False
        
        quote = response.json()
        
        # Check required fields
        required = ["days", "rate_per_day", "rental_total", "total"]
        missing = [f for f in required if f not in quote]
        if missing:
            print_error(f"Missing quote fields: {missing}")
            return False
        
        # Check days calculation
        if quote["days"] != 3:
            print_error(f"Expected 3 days, got {quote['days']}")
            return False
        
        # Check rental_total = days * rate_per_day (approximately, due to rounding)
        expected_rental = quote["days"] * quote["rate_per_day"]
        if abs(quote["rental_total"] - expected_rental) > 0.1:
            print_error(f"rental_total mismatch: expected ~{expected_rental}, got {quote['rental_total']}")
            return False
        
        print_result(True, f"Quote OK: {quote['days']} days, rate={quote['rate_per_day']}, rental_total={quote['rental_total']}, total={quote['total']}")
        return True
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Test 6: Auth and company email update flow
# ============================================================================
def test_company_email_update():
    print_test("Auth and company email update flow")
    
    try:
        # Step 1: Login as company
        print("Step 1: Login as company...")
        login_response = requests.post(
            f"{BASE_URL}/auth/login",
            json={"email": COMPANY_EMAIL, "password": COMPANY_PASSWORD},
            timeout=10
        )
        
        if login_response.status_code != 200:
            print_error("Login failed", login_response)
            return False
        
        # Extract cookies
        cookies = login_response.cookies
        if not cookies.get("access_token"):
            print_error("No access_token cookie received")
            return False
        
        print_result(True, "Login successful, access_token received")
        
        # Step 2: Get current company info
        print("\nStep 2: Get current company info...")
        company_response = requests.get(
            f"{BASE_URL}/dashboard/company",
            cookies=cookies,
            timeout=10
        )
        
        if company_response.status_code != 200:
            print_error("Failed to get company info", company_response)
            return False
        
        company = company_response.json()
        original_email = company.get("email")
        company_slug = company.get("slug")
        print(f"Current company email: {original_email}, slug: {company_slug}")
        
        # Step 3: Update email
        print("\nStep 3: Update company email...")
        new_email = "newcontact@fryrent.md"
        update_response = requests.put(
            f"{BASE_URL}/dashboard/company",
            json={"email": new_email},
            cookies=cookies,
            timeout=10
        )
        
        if update_response.status_code != 200:
            print_error("Email update failed", update_response)
            return False
        
        updated_company = update_response.json()
        if updated_company.get("email") != new_email:
            print_error(f"Email not updated: expected {new_email}, got {updated_company.get('email')}")
            return False
        
        print_result(True, f"Email updated to {new_email}")
        
        # Step 4: Verify via GET /api/dashboard/company
        print("\nStep 4: Verify via GET /api/dashboard/company...")
        verify_response = requests.get(
            f"{BASE_URL}/dashboard/company",
            cookies=cookies,
            timeout=10
        )
        
        if verify_response.status_code != 200:
            print_error("Failed to verify company info", verify_response)
            return False
        
        verified_company = verify_response.json()
        if verified_company.get("email") != new_email:
            print_error(f"Email verification failed: expected {new_email}, got {verified_company.get('email')}")
            return False
        
        print_result(True, f"Email verified via dashboard: {verified_company.get('email')}")
        
        # Step 5: Verify via public GET /api/companies/{slug}
        print("\nStep 5: Verify via public GET /api/companies/{slug}...")
        public_response = requests.get(
            f"{BASE_URL}/companies/{company_slug}",
            timeout=10
        )
        
        if public_response.status_code != 200:
            print_error("Failed to get public company info", public_response)
            return False
        
        public_company = public_response.json()
        if public_company.get("email") != new_email:
            print_error(f"Public email verification failed: expected {new_email}, got {public_company.get('email')}")
            return False
        
        print_result(True, f"Email verified via public endpoint: {public_company.get('email')}")
        
        # Step 6: Restore original email
        print("\nStep 6: Restore original email...")
        restore_response = requests.put(
            f"{BASE_URL}/dashboard/company",
            json={"email": original_email},
            cookies=cookies,
            timeout=10
        )
        
        if restore_response.status_code != 200:
            print_error("Failed to restore original email", restore_response)
            return False
        
        print_result(True, f"Original email restored: {original_email}")
        
        return True
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Test 7: Admin login and GET /api/admin/companies
# ============================================================================
def test_admin_login():
    print_test("Admin login and GET /api/admin/companies")
    
    try:
        # Step 1: Login as admin
        print("Step 1: Login as admin...")
        login_response = requests.post(
            f"{BASE_URL}/auth/login",
            json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD},
            timeout=10
        )
        
        if login_response.status_code != 200:
            print_error("Admin login failed", login_response)
            return False
        
        cookies = login_response.cookies
        if not cookies.get("access_token"):
            print_error("No access_token cookie received")
            return False
        
        print_result(True, "Admin login successful")
        
        # Step 2: GET /api/admin/companies
        print("\nStep 2: GET /api/admin/companies...")
        companies_response = requests.get(
            f"{BASE_URL}/admin/companies",
            cookies=cookies,
            timeout=10
        )
        
        if companies_response.status_code != 200:
            print_error("Failed to get companies list", companies_response)
            return False
        
        companies = companies_response.json()
        
        if not isinstance(companies, list):
            print_error(f"Expected list, got {type(companies)}")
            return False
        
        print_result(True, f"Admin companies list retrieved: {len(companies)} companies")
        return True
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Test 8: Booking creation with slug-based car
# ============================================================================
def test_booking_with_slug(slug_test_data):
    print_test("Booking creation with slug-based car")
    
    try:
        if not slug_test_data or len(slug_test_data) < 3:
            print_error("No slug data from previous test")
            return False
        
        car_slug = slug_test_data[1]
        car_id = slug_test_data[2]
        
        # Login as client first
        print("Step 1: Login as client...")
        login_response = requests.post(
            f"{BASE_URL}/auth/login",
            json={"email": CLIENT_EMAIL, "password": CLIENT_PASSWORD},
            timeout=10
        )
        
        if login_response.status_code != 200:
            print_error("Client login failed", login_response)
            return False
        
        cookies = login_response.cookies
        print_result(True, "Client login successful")
        
        # Create booking with car_id (the backend expects car_id in BookingIn)
        print(f"\nStep 2: Create booking for car {car_id}...")
        start = date.today() + timedelta(days=2)
        end = start + timedelta(days=4)
        
        booking_data = {
            "car_id": car_id,  # Use UUID, not slug (as per BookingIn model)
            "start_date": start.isoformat(),
            "end_date": end.isoformat(),
            "full_name": "Ion Popescu",
            "phone": "+373 69 123 456",
            "email": CLIENT_EMAIL,
            "notes": "Test booking"
        }
        
        booking_response = requests.post(
            f"{BASE_URL}/bookings",
            json=booking_data,
            cookies=cookies,
            timeout=10
        )
        
        if booking_response.status_code != 200:
            print_error("Booking creation failed", booking_response)
            return False
        
        booking = booking_response.json()
        
        # Check booking fields
        if booking.get("car_id") != car_id:
            print_error(f"Wrong car_id in booking: expected {car_id}, got {booking.get('car_id')}")
            return False
        
        if booking.get("status") != "pending":
            print_error(f"Expected status=pending, got {booking.get('status')}")
            return False
        
        print_result(True, f"Booking created successfully: id={booking.get('id')}, status={booking.get('status')}")
        return True
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Test 9: Filter combos with pagination
# ============================================================================
def test_filters_with_pagination():
    print_test("Filter combos with pagination")
    
    try:
        # Test 1: Brand filter with pagination
        print("Test 1: Brand filter with pagination...")
        response1 = requests.get(f"{BASE_URL}/cars?brand=Toyota&page=1&page_size=5", timeout=10)
        
        if response1.status_code != 200:
            print_error("Brand filter failed", response1)
            return False
        
        data1 = response1.json()
        
        if not isinstance(data1, dict) or "items" not in data1:
            print_error("Expected paginated response")
            return False
        
        # Check all items have brand=Toyota
        for car in data1["items"]:
            if car.get("brand") != "Toyota":
                print_error(f"Filter failed: expected Toyota, got {car.get('brand')}")
                return False
        
        print_result(True, f"Brand filter OK: {len(data1['items'])} Toyota cars, total={data1['total']}")
        
        # Test 2: Transmission filter with pagination
        print("\nTest 2: Transmission filter with pagination...")
        response2 = requests.get(f"{BASE_URL}/cars?transmission=automatic&page=1&page_size=10", timeout=10)
        
        if response2.status_code != 200:
            print_error("Transmission filter failed", response2)
            return False
        
        data2 = response2.json()
        
        # Check all items have transmission=automatic
        for car in data2["items"]:
            if car.get("transmission") != "automatic":
                print_error(f"Filter failed: expected automatic, got {car.get('transmission')}")
                return False
        
        print_result(True, f"Transmission filter OK: {len(data2['items'])} automatic cars, total={data2['total']}")
        
        # Test 3: Search with pagination
        print("\nTest 3: Search filter with pagination...")
        response3 = requests.get(f"{BASE_URL}/cars?search=BMW&page=1&page_size=5", timeout=10)
        
        if response3.status_code != 200:
            print_error("Search filter failed", response3)
            return False
        
        data3 = response3.json()
        
        # Check items contain BMW in brand or model
        for car in data3["items"]:
            if "BMW" not in car.get("brand", "") and "BMW" not in car.get("model", ""):
                print_error(f"Search filter failed: BMW not in {car.get('brand')} {car.get('model')}")
                return False
        
        print_result(True, f"Search filter OK: {len(data3['items'])} BMW cars, total={data3['total']}")
        
        # Test 4: Combined filters
        print("\nTest 4: Combined filters (brand + transmission)...")
        response4 = requests.get(f"{BASE_URL}/cars?brand=Toyota&transmission=automatic&page=1&page_size=5", timeout=10)
        
        if response4.status_code != 200:
            print_error("Combined filters failed", response4)
            return False
        
        data4 = response4.json()
        
        # Check all items match both filters
        for car in data4["items"]:
            if car.get("brand") != "Toyota" or car.get("transmission") != "automatic":
                print_error(f"Combined filter failed: {car.get('brand')} {car.get('transmission')}")
                return False
        
        print_result(True, f"Combined filters OK: {len(data4['items'])} Toyota automatic cars, total={data4['total']}")
        
        return True
        
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False

# ============================================================================
# Main test runner
# ============================================================================
def run_all_tests():
    print("\n" + "="*80)
    print("FRYRENT BACKEND API TEST SUITE")
    print("="*80)
    print(f"Backend URL: {BASE_URL}")
    print("="*80)
    
    results = []
    
    # Test 1: Default pagination
    result1 = test_cars_pagination_default()
    results.append(("Default pagination", result1))
    
    # Test 2: Custom pagination
    result2 = test_cars_pagination_custom()
    results.append(("Custom pagination", result2))
    
    # Test 3: Legacy limit mode
    result3 = test_cars_legacy_limit()
    results.append(("Legacy limit mode", result3))
    
    # Test 4: Slug and UUID lookup (depends on test 1)
    result4 = test_car_slug_and_uuid_lookup(result1 if result1 and result1[0] else None)
    results.append(("Slug and UUID lookup", result4))
    
    # Test 5: Quote with slug (depends on test 4)
    result5 = test_car_quote_with_slug(result4 if result4 and result4[0] else None)
    results.append(("Quote with slug", result5))
    
    # Test 6: Company email update
    result6 = test_company_email_update()
    results.append(("Company email update", result6))
    
    # Test 7: Admin login
    result7 = test_admin_login()
    results.append(("Admin login", result7))
    
    # Test 8: Booking with slug (depends on test 4)
    result8 = test_booking_with_slug(result4 if result4 and result4[0] else None)
    results.append(("Booking creation", result8))
    
    # Test 9: Filters with pagination
    result9 = test_filters_with_pagination()
    results.append(("Filters with pagination", result9))
    
    # Summary
    print("\n" + "="*80)
    print("TEST SUMMARY")
    print("="*80)
    
    passed = 0
    failed = 0
    
    for name, result in results:
        # Handle tuple results (success, data)
        success = result[0] if isinstance(result, tuple) else result
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {name}")
        if success:
            passed += 1
        else:
            failed += 1
    
    print("="*80)
    print(f"Total: {passed + failed} tests | Passed: {passed} | Failed: {failed}")
    print("="*80)
    
    return failed == 0

if __name__ == "__main__":
    success = run_all_tests()
    exit(0 if success else 1)
