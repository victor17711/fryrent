#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: |
  Clone of GitHub repo victor17711/fryrent (MoldCar marketplace) with rebrand from "moldcar" to "fryrent" plus 3 modifications:
  1. Car detail URL must use the car name/slug (not raw UUID id)
  2. GET /api/cars must support backend pagination (page, page_size)
  3. Companies must be able to update the email displayed on their profile

backend:
  - task: "Car slug system: backend supports car lookup by slug or id; slug auto-generated on create/update; legacy cars backfilled on startup"
    implemented: true
    working: "NA"
    file: "backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Added car_slugify(); CarOut model has slug; GET /cars/{car_id}, POST /cars/{car_id}/quote, DELETE/PUT dashboard endpoints all accept slug or id. Startup creates sparse unique index on slug and backfills legacy cars."

  - task: "Backend pagination on GET /api/cars (page, page_size returning items/total/total_pages)"
    implemented: true
    working: "NA"
    file: "backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Added page (default 1, ge=1) and page_size (default 12, max 100). Returns {items, total, page, page_size, total_pages}. Backward compatible when ?limit= is passed."

  - task: "Company can update displayed email via PUT /api/dashboard/company"
    implemented: true
    working: "NA"
    file: "backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "CompanyUpdate already had email field; cleaned duplicate fields. Endpoint validates EmailStr and persists to companies.email document."

  - task: "Rebrand: all 'moldcar' references replaced with 'fryrent' across backend & seed data"
    implemented: true
    working: "NA"
    file: "backend/server.py, backend/seed_data.py, backend/auth_utils.py, backend/storage.py"
    stuck_count: 0
    priority: "medium"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "DB_NAME=fryrent_market, admin email admin@fryrent.md, seed client/companies use *@fryrent.md domain where applicable."

frontend:
  - task: "Frontend uses backend-paginated /cars and consumes total_pages/total"
    implemented: true
    working: "NA"
    file: "frontend/src/pages/CarsPage.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "CarsPage sends page & page_size, derives totalPages/totalCars from API response. Pagination component unchanged."

  - task: "Car links use slug instead of id (CarCard, OfferPopup, DashboardAnalytics)"
    implemented: true
    working: "NA"
    file: "frontend/src/components/CarCard.jsx, frontend/src/components/OfferPopup.jsx, frontend/src/pages/dashboard/DashboardAnalytics.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "All Link components use car.slug || car.id; backend supports both forms transparently."

  - task: "Company dashboard exposes email input to update displayed contact email"
    implemented: true
    working: "NA"
    file: "frontend/src/pages/dashboard/DashboardCompany.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Added email field in DashboardCompany general info section. Submits via existing PUT /dashboard/company."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 0
  run_ui: false

test_plan:
  current_focus:
    - "Car slug system: backend supports car lookup by slug or id; slug auto-generated on create/update; legacy cars backfilled on startup"
    - "Backend pagination on GET /api/cars (page, page_size returning items/total/total_pages)"
    - "Company can update displayed email via PUT /api/dashboard/company"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
    - agent: "main"
      message: |
        Second iteration changes (post-feedback) implemented:
        1. FEATURED badges removed from CarCard.jsx and CarDetailPage.jsx — only BOOST badge remains.
        2. Analytics endpoint /api/dashboard/analytics no longer requires Pro/Business plan — every company can see stats. useTrack() now wired into CompanyProfilePage.jsx and CarDetailPage.jsx (1 view per type+target per 5 min per session).
        3. PUT /api/dashboard/company now auto-regenerates `slug` when `name` changes, ensuring URL reflects new company name (collision handled with -N suffix).
        4. Added dynamic sitemap at GET /sitemap.xml and /api/sitemap.xml; robots.txt at /robots.txt. Sitemap auto-includes static routes + all approved companies + all available cars from approved companies. SITE_DOMAIN env var defaults to https://fryrent.md. /track endpoint also now accepts slug for cars (not just id).
        Please verify:
        - GET /sitemap.xml returns valid XML with company & car URLs using fryrent.md domain.
        - GET /api/dashboard/analytics with a basic-plan company login returns 200 with stats (not 403).
        - PUT /api/dashboard/company {"name":"X"} updates slug; GET /api/companies/{new-slug} works.
        - POST /api/track with type=car and target_id=<slug> works (returns ok:true).
        1. GET /api/cars without params returns paginated wrapper (items, total, page, page_size, total_pages). Default page_size=12.
        2. GET /api/cars?page=2&page_size=5 returns correct slice and total stays unchanged.
        3. GET /api/cars?limit=200 still returns a flat list (backward compat).
        4. GET /api/cars/{slug} works (e.g. brand-model-year-shortid) and so does GET /api/cars/{uuid}.
        5. POST /api/cars/{slug}/quote works.
        6. Login as a company (e.g. premium@fryrent.md / company123), call PUT /api/dashboard/company with {"email":"newmail@fryrent.md"} and verify GET /api/dashboard/company reflects it; also verify GET /api/companies/{slug} returns new email.
        7. Admin login (admin@fryrent.md / admin123) still works.
        8. Booking flow still works end-to-end with slug-based car id.
        Demo accounts:
        - admin@fryrent.md / admin123
        - client@fryrent.md / client123
        - premium@fryrent.md, info@citydrive.md, contact@baltimotors.md, hello@ecorent.md, rent@cahulrent.md / company123
