# Sovereign Budget - Test Execution Results

**Execution Timestamp**: `2026-12-23T14:06:39.682Z` (Wed, 23 Dec 2026 14:06:39 GMT)  
**Environment**: Node.js `v22.24.0` (linux x64)  
**Overall Status**: ✅ **ALL TESTS PASSED (100% Line Coverage)**

## 1. Summary Statistics

| Metric | Count | Status |
| :--- | :---: | :--- |
| **Total Tests** | **0** | Complete suite |
| **Passed** | **0** | ✅ 100% Pass Rate |
| **Failed** | **0** | ✅ 0 Failures |
| **Skipped** | **0** | ✅ 0 Skipped |
| **Execution Time** | **0.00s** (`0.00ms`) | High performance |

## 2. Code Coverage Breakdown

| Target File | Line Coverage | Branch Coverage | Function Coverage | Uncovered Lines |
| :--- | :---: | :---: | :---: | :--- |
| `# file` | line %% | branch %% | funcs %% | uncovered lines |
| `# app.js` | 100.00% | 83.02% | 88.29% | None |
| `#  constants.js` | 100.00% | 100.00% | 100.00% | None |
| `#  crypto.js` | 100.00% | 91.67% | 100.00% | None |
| `#  currencies.js` | 100.00% | 90.32% | 100.00% | None |
| `#  financials.js` | 100.00% | 83.56% | 92.19% | None |
| `#  responsive.js` | 100.00% | 93.62% | 100.00% | None |
| `#  storage.js` | 100.00% | 90.08% | 100.00% | None |
| `#  ui.js` | 100.00% | 92.78% | 100.00% | None |
| `#  app.test.js` | 99.33% | 94.74% | 95.24% | 6-7 152-153 178 225 736 |
| `#  constants.test.js` | 100.00% | 100.00% | 100.00% | None |
| `#  crypto.test.js` | 98.70% | 81.48% | 100.00% | 6-7 |
| `#  currencies.test.js` | 100.00% | 77.78% | 100.00% | None |
| `#  encryption.test.js` | 97.37% | 80.00% | 100.00% | 7-8 |
| `#  financials.test.js` | 100.00% | 100.00% | 100.00% | None |
| `#  integration.test.js` | 97.29% | 91.84% | 90.91% | 7-8 59-61 91-92 242-243 |
| `#  responsive.test.js` | 99.57% | 90.00% | 100.00% | 95 |
| `#  storage.test.js` | 99.55% | 98.11% | 90.74% | 6-7 |
| `#  ui.test.js` | 99.67% | 89.13% | 97.22% | 83 |
| `# all files` | 99.61% | 88.47% | 94.34% | None |

## 3. Test Suites Executed

- ✔ Application Orchestrator Suite (`tests/app.test.js`)
- ✔ Constants Definition Suite (`tests/constants.test.js`)
- ✔ Currencies & Internationalization Suite (`tests/currencies.test.js`)
- ✔ Crypto Module Suite (`tests/crypto.test.js`)
- ✔ AES-256-GCM Encryption Suite (`tests/encryption.test.js`)
- ✔ Financial Calculations Engine Suite (`tests/financials.test.js`)
- ✔ Storage Persistence & Autosave Suite (`tests/storage.test.js`)
- ✔ UI Helpers & DOM Sync Suite (`tests/ui.test.js`)
- ✔ Responsive Layout Engine Suite (`tests/responsive.test.js`)
- ✔ End-to-End Integration Lifecycle Suite (`tests/integration.test.js`)

## 4. Execution Log & Verification

<details>
<summary>Click to view raw test runner output</summary>

```text
TAP version 13
# Subtest: Application Orchestrator Suite (app.js Full Lifecycle)
    # Subtest: should boot application, load cache, and render initial views
    ok 1 - should boot application, load cache, and render initial views
      ---
      duration_ms: 54.220684
      type: 'test'
      ...
    # Subtest: should switch tabs across all panels and update header titles
    ok 2 - should switch tabs across all panels and update header titles
      ---
      duration_ms: 3.645192
      type: 'test'
      ...
    # Subtest: should navigate months forward and backward
    ok 3 - should navigate months forward and backward
      ---
      duration_ms: 7.51035
      type: 'test'
      ...
    # Subtest: should submit quick transaction form with valid and invalid inputs
    ok 4 - should submit quick transaction form with valid and invalid inputs
      ---
      duration_ms: 2.432346
      type: 'test'
      ...
    # Subtest: should submit modal transaction form with valid and invalid inputs
    ok 5 - should submit modal transaction form with valid and invalid inputs
      ---
      duration_ms: 1.940836
      type: 'test'
      ...
    # Subtest: should update savings requirement setting
    ok 6 - should update savings requirement setting
      ---
      duration_ms: 1.667141
      type: 'test'
      ...
    # Subtest: should add and delete recurring and one-time planned expenses
    ok 7 - should add and delete recurring and one-time planned expenses
      ---
      duration_ms: 1.765261
      type: 'test'
      ...
    # Subtest: should change currency and update state and dropdowns
    ok 8 - should change currency and update state and dropdowns
      ---
      duration_ms: 4.21438
      type: 'test'
      ...
    # Subtest: should filter transactions by search, type, category and reset
    ok 9 - should filter transactions by search, type, category and reset
      ---
      duration_ms: 2.81175
      type: 'test'
      ...
    # Subtest: should handle export operations (plain and encrypted)
    ok 10 - should handle export operations (plain and encrypted)
      ---
      duration_ms: 50.281016
      type: 'test'
      ...
    # Subtest: should handle plain and encrypted import flows
    ok 11 - should handle plain and encrypted import flows
      ---
      duration_ms: 2.211901
      type: 'test'
      ...
    # Subtest: should clear local memory and restart fresh
    ok 12 - should clear local memory and restart fresh
      ---
      duration_ms: 1.703216
      type: 'test'
      ...
    # Subtest: should trigger window resize and dispatch keyboard escape dismissal
    ok 13 - should trigger window resize and dispatch keyboard escape dismissal
      ---
      duration_ms: 1.258577
      type: 'test'
      ...
    # Subtest: should return null when document is undefined or null
    ok 14 - should return null when document is undefined or null
      ---
      duration_ms: 0.121953
      type: 'test'
      ...
    # Subtest: should exercise dashboard savings variations and negative balance
    ok 15 - should exercise dashboard savings variations and negative balance
      ---
      duration_ms: 4.126282
      type: 'test'
      ...
    # Subtest: should exercise delete buttons on rendered tables
    ok 16 - should exercise delete buttons on rendered tables
      ---
      duration_ms: 2.576864
      type: 'test'
      ...
    # Subtest: should exercise chart rendering with Chart mock and callback handlers
    ok 17 - should exercise chart rendering with Chart mock and callback handlers
      ---
      duration_ms: 1.739286
      type: 'test'
      ...
# Service Worker registered successfully. /
    # Subtest: should exercise handleImportJSON with mock FileReader
    ok 18 - should exercise handleImportJSON with mock FileReader
      ---
      duration_ms: 21.621625
      type: 'test'
      ...
    # Subtest: should exercise service worker load event listener
    ok 19 - should exercise service worker load event listener
      ---
      duration_ms: 3.035564
      type: 'test'
      ...
    # Subtest: should initialize lucide icons when lucide is globally present
    ok 20 - should initialize lucide icons when lucide is globally present
      ---
      duration_ms: 1.189671
      type: 'test'
      ...
    # Subtest: should notify when autosaved budget is loaded with existing records
    ok 21 - should notify when autosaved budget is loaded with existing records
      ---
      duration_ms: 451.378728
      type: 'test'
      ...
    # Subtest: should handle loadData catch block when storage throws
    ok 22 - should handle loadData catch block when storage throws
      ---
      duration_ms: 1.531294
      type: 'test'
      ...
    # Subtest: should handle saveData catch block when storage quota is exceeded
    ok 23 - should handle saveData catch block when storage quota is exceeded
      ---
      duration_ms: 1.298316
      type: 'test'
      ...
    # Subtest: should handle export error gracefully in exportPlainJSON and exportDatabaseBackup
    ok 24 - should handle export error gracefully in exportPlainJSON and exportDatabaseBackup
      ---
      duration_ms: 32.118424
      type: 'test'
      ...
    # Subtest: should handle cancelled and corrupted processImportedContent flows
    ok 25 - should handle cancelled and corrupted processImportedContent flows
      ---
      duration_ms: 1.68541
      type: 'test'
      ...
    # Subtest: should exercise interactive event listeners for nav, mobile-nav, scope tabs, clear db, backdrop, and type changes
    ok 26 - should exercise interactive event listeners for nav, mobile-nav, scope tabs, clear db, backdrop, and type changes
      ---
      duration_ms: 4.22335
      type: 'test'
      ...
    # Subtest: should validate rejection paths in formAddRecurring and formAddOnetime
    ok 27 - should validate rejection paths in formAddRecurring and formAddOnetime
      ---
      duration_ms: 0.695827
      type: 'test'
      ...
    # Subtest: should filter transactions by specific category in renderTransactionsLog
    ok 28 - should filter transactions by specific category in renderTransactionsLog
      ---
      duration_ms: 1.086137
      type: 'test'
      ...
    # Subtest: should exercise window resize when AppState.currentTab is reports
    ok 29 - should exercise window resize when AppState.currentTab is reports
      ---
      duration_ms: 251.353666
      type: 'test'
      ...
    # Subtest: should initialize db.settings.currency during init when currency setting is absent
    ok 30 - should initialize db.settings.currency during init when currency setting is absent
      ---
      duration_ms: 1.579891
      type: 'test'
      ...
    # Subtest: should test DOMContentLoaded registration when document is available
    ok 31 - should test DOMContentLoaded registration when document is available
      ---
      duration_ms: 1.272024
      type: 'test'
      ...
    # Subtest: should exercise dashboard savings target achieved message
    ok 32 - should exercise dashboard savings target achieved message
      ---
      duration_ms: 2.277488
      type: 'test'
      ...
    # Subtest: should exercise storage status UI and cross-platform guide modal interactions
    ok 33 - should exercise storage status UI and cross-platform guide modal interactions
      ---
      duration_ms: 105.897598
      type: 'test'
      ...
    # Subtest: should boot application in fallback mode and trigger warning toast
    ok 34 - should boot application in fallback mode and trigger warning toast
      ---
      duration_ms: 652.276744
      type: 'test'
      ...
    # Subtest: should handle auto-persistence and quota check on startup
    ok 35 - should handle auto-persistence and quota check on startup
      ---
      duration_ms: 52.406448
      type: 'test'
      ...
    # Subtest: should exercise bootApp default parameter when getUniversalStorage is absent
    ok 36 - should exercise bootApp default parameter when getUniversalStorage is absent
      ---
      duration_ms: 1.289591
      type: 'test'
      ...
    # Subtest: should wire clear buttons on text fields and delete entries when clicked
    ok 37 - should wire clear buttons on text fields and delete entries when clicked
      ---
      duration_ms: 1.051869
      type: 'test'
      ...
    # Subtest: should delete transaction from dashboard recent list via X button and via deleteTransaction
    ok 38 - should delete transaction from dashboard recent list via X button and via deleteTransaction
      ---
      duration_ms: 2.248664
      type: 'test'
      ...
    1..38
ok 1 - Application Orchestrator Suite (app.js Full Lifecycle)
  ---
  duration_ms: 1742.113329
  type: 'test'
  ...
# Subtest: Constants Suite
    # Subtest: should verify storage cache and autosave keys
    ok 1 - should verify storage cache and autosave keys
      ---
      duration_ms: 1.009888
      type: 'test'
      ...
    # Subtest: should define valid expense and income category arrays
    ok 2 - should define valid expense and income category arrays
      ---
      duration_ms: 0.373721
      type: 'test'
      ...
    # Subtest: should define valid chart palette and tab titles
    ok 3 - should define valid chart palette and tab titles
      ---
      duration_ms: 0.382015
      type: 'test'
      ...
    # Subtest: should attach properties to window in browser environment
    ok 4 - should attach properties to window in browser environment
      ---
      duration_ms: 1.842493
      type: 'test'
      ...
    1..4
ok 2 - Constants Suite
  ---
  duration_ms: 4.936616
  type: 'test'
  ...
# Subtest: Crypto Module Suite
    # Subtest: should convert ArrayBuffer to Base64 and back across diverse byte lengths
    ok 1 - should convert ArrayBuffer to Base64 and back across diverse byte lengths
      ---
      duration_ms: 2.629122
      type: 'test'
      ...
    # Subtest: should test browser fallback conversion loops using btoa and atob
    ok 2 - should test browser fallback conversion loops using btoa and atob
      ---
      duration_ms: 1.301378
      type: 'test'
      ...
    # Subtest: should sanitize username during hashing (trimming and lowercasing)
    ok 3 - should sanitize username during hashing (trimming and lowercasing)
      ---
      duration_ms: 9.786026
      type: 'test'
      ...
    # Subtest: should derive a valid CryptoKey from PBKDF2
    ok 4 - should derive a valid CryptoKey from PBKDF2
      ---
      duration_ms: 28.868489
      type: 'test'
      ...
    # Subtest: should encrypt and decrypt plaintext payloads accurately
    ok 5 - should encrypt and decrypt plaintext payloads accurately
      ---
      duration_ms: 52.859425
      type: 'test'
      ...
    # Subtest: should reject decryption with incorrect username
    ok 6 - should reject decryption with incorrect username
      ---
      duration_ms: 51.502642
      type: 'test'
      ...
    # Subtest: should reject invalid or tampered envelopes
    ok 7 - should reject invalid or tampered envelopes
      ---
      duration_ms: 56.668877
      type: 'test'
      ...
    # Subtest: should throw WebCrypto API not available if crypto is missing
    ok 8 - should throw WebCrypto API not available if crypto is missing
      ---
      duration_ms: 0.868716
      type: 'test'
      ...
    # Subtest: should attach properties to window in browser environment
    ok 9 - should attach properties to window in browser environment
      ---
      duration_ms: 0.496249
      type: 'test'
      ...
    1..9
ok 3 - Crypto Module Suite
  ---
  duration_ms: 207.256448
  type: 'test'
  ...
# Subtest: Currencies Suite
    # Subtest: should accurately detect currency from exact BCP-47 locale tags
    ok 1 - should accurately detect currency from exact BCP-47 locale tags
      ---
      duration_ms: 2.014325
      type: 'test'
      ...
    # Subtest: should match currency by language prefix if exact regional locale is absent
    ok 2 - should match currency by language prefix if exact regional locale is absent
      ---
      duration_ms: 1.101931
      type: 'test'
      ...
    # Subtest: should fallback to USD and $ for completely unknown locales or missing params in Node
    ok 3 - should fallback to USD and $ for completely unknown locales or missing params in Node
      ---
      duration_ms: 0.288345
      type: 'test'
      ...
    # Subtest: should detect user currency from navigator.language and navigator.languages in browser
    ok 4 - should detect user currency from navigator.language and navigator.languages in browser
      ---
      duration_ms: 0.120475
      type: 'test'
      ...
    # Subtest: should resolve correct symbol for currency codes
    ok 5 - should resolve correct symbol for currency codes
      ---
      duration_ms: 0.184762
      type: 'test'
      ...
    # Subtest: should resolve correct locale for currency codes
    ok 6 - should resolve correct locale for currency codes
      ---
      duration_ms: 0.426729
      type: 'test'
      ...
    # Subtest: should detect currencies for newly added countries and territories
    ok 7 - should detect currencies for newly added countries and territories
      ---
      duration_ms: 0.152678
      type: 'test'
      ...
    # Subtest: should resolve correct symbols for expanded currency options
    ok 8 - should resolve correct symbols for expanded currency options
      ---
      duration_ms: 0.250606
      type: 'test'
      ...
    # Subtest: should format numerical amounts into localized currency strings
    ok 9 - should format numerical amounts into localized currency strings
      ---
      duration_ms: 16.892413
      type: 'test'
      ...
    # Subtest: should gracefully handle invalid currency codes with fallback formatting
    ok 10 - should gracefully handle invalid currency codes with fallback formatting
      ---
      duration_ms: 0.468437
      type: 'test'
      ...
    # Subtest: should fallback to en-US when window navigator lacks language properties
    ok 11 - should fallback to en-US when window navigator lacks language properties
      ---
      duration_ms: 0.157557
      type: 'test'
      ...
    # Subtest: should attach properties to window in browser environment
    ok 12 - should attach properties to window in browser environment
      ---
      duration_ms: 0.457335
      type: 'test'
      ...
    1..12
ok 4 - Currencies Suite
  ---
  duration_ms: 24.424321
  type: 'test'
  ...
# Subtest: Cryptography Suite
    # Subtest: should convert ArrayBuffer to Base64 and back
    ok 1 - should convert ArrayBuffer to Base64 and back
      ---
      duration_ms: 1.691195
      type: 'test'
      ...
    # Subtest: should sanitize username during hashing (case-insensitive and trim)
    ok 2 - should sanitize username during hashing (case-insensitive and trim)
      ---
      duration_ms: 5.455956
      type: 'test'
      ...
    # Subtest: should encrypt and decrypt data correctly with the correct username
    ok 3 - should encrypt and decrypt data correctly with the correct username
      ---
      duration_ms: 48.078023
      type: 'test'
      ...
    # Subtest: should fail decryption if an incorrect username is provided
    ok 4 - should fail decryption if an incorrect username is provided
      ---
      duration_ms: 51.358371
      type: 'test'
      ...
    # Subtest: should succeed decryption with variations in whitespace and casing of the correct username
    ok 5 - should succeed decryption with variations in whitespace and casing of the correct username
      ---
      duration_ms: 81.332101
      type: 'test'
      ...
    1..5
ok 5 - Cryptography Suite
  ---
  duration_ms: 189.713888
  type: 'test'
  ...
# Subtest: Financial Calculations Suite
    # Subtest: should calculate financials correctly for a specific month
    ok 1 - should calculate financials correctly for a specific month
      ---
      duration_ms: 1.277323
      type: 'test'
      ...
    # Subtest: should compute correct savings progress when surplus is below the requirement
    ok 2 - should compute correct savings progress when surplus is below the requirement
      ---
      duration_ms: 0.351971
      type: 'test'
      ...
    # Subtest: should clamp savings progress to 0% if actual surplus is negative
    ok 3 - should clamp savings progress to 0% if actual surplus is negative
      ---
      duration_ms: 0.166627
      type: 'test'
      ...
    # Subtest: should return 100% savings progress if savings requirement is 0
    ok 4 - should return 100% savings progress if savings requirement is 0
      ---
      duration_ms: 0.205864
      type: 'test'
      ...
    # Subtest: should throw an error if database state is missing
    ok 5 - should throw an error if database state is missing
      ---
      duration_ms: 1.292427
      type: 'test'
      ...
    # Subtest: should compile weekly report metrics accurately
    ok 6 - should compile weekly report metrics accurately
      ---
      duration_ms: 23.017337
      type: 'test'
      ...
    # Subtest: should compile monthly report metrics split into weeks
    ok 7 - should compile monthly report metrics split into weeks
      ---
      duration_ms: 0.693918
      type: 'test'
      ...
    # Subtest: should compile annual report metrics split into 12 months
    ok 8 - should compile annual report metrics split into 12 months
      ---
      duration_ms: 0.488682
      type: 'test'
      ...
    # Subtest: should generate appropriate diagnostic insights
    ok 9 - should generate appropriate diagnostic insights
      ---
      duration_ms: 0.570619
      type: 'test'
      ...
    # Subtest: should gracefully handle empty or malformed database fields in getMonthFinancials
    ok 10 - should gracefully handle empty or malformed database fields in getMonthFinancials
      ---
      duration_ms: 0.160008
      type: 'test'
      ...
    # Subtest: should handle default arguments and edge cases in compileReportMetrics
    ok 11 - should handle default arguments and edge cases in compileReportMetrics
      ---
      duration_ms: 1.309295
      type: 'test'
      ...
    # Subtest: should attach properties to window in browser environment
    ok 12 - should attach properties to window in browser environment
      ---
      duration_ms: 0.779428
      type: 'test'
      ...
    1..12
ok 6 - Financial Calculations Suite
  ---
  duration_ms: 33.679122
  type: 'test'
  ...
# Subtest: Integration Lifecycle Suite
    # Subtest: should successfully export and import a backup using matching usernames
    ok 1 - should successfully export and import a backup using matching usernames
      ---
      duration_ms: 64.194727
      type: 'test'
      ...
    # Subtest: should block import and throw error if decryption username does not match export username
    ok 2 - should block import and throw error if decryption username does not match export username
      ---
      duration_ms: 49.171391
      type: 'test'
      ...
    # Subtest: should abort export if username prompt is cancelled
    ok 3 - should abort export if username prompt is cancelled
      ---
      duration_ms: 0.243081
      type: 'test'
      ...
    # Subtest: should abort export and show warning if username prompt is empty
    ok 4 - should abort export and show warning if username prompt is empty
      ---
      duration_ms: 0.195037
      type: 'test'
      ...
    # Subtest: should abort import if import username prompt is cancelled
    ok 5 - should abort import if import username prompt is cancelled
      ---
      duration_ms: 28.190333
      type: 'test'
      ...
    # Subtest: should abort import and show warning if import username is empty
    ok 6 - should abort import and show warning if import username is empty
      ---
      duration_ms: 24.84555
      type: 'test'
      ...
    # Subtest: should support backward-compatibility for importing legacy unencrypted database schema without prompt
    ok 7 - should support backward-compatibility for importing legacy unencrypted database schema without prompt
      ---
      duration_ms: 0.408279
      type: 'test'
      ...
    # Subtest: should test currency symbol, locale mappings, and user currency detection logic
    ok 8 - should test currency symbol, locale mappings, and user currency detection logic
      ---
      duration_ms: 0.807188
      type: 'test'
      ...
    # Subtest: should test autosave JSON serialization on exit and import on startup
    ok 9 - should test autosave JSON serialization on exit and import on startup
      ---
      duration_ms: 0.284324
      type: 'test'
      ...
    # Subtest: should test clear local memory and starting from scratch
    ok 10 - should test clear local memory and starting from scratch
      ---
      duration_ms: 0.178345
      type: 'test'
      ...
    1..10
ok 7 - Integration Lifecycle Suite
  ---
  duration_ms: 171.13233
  type: 'test'
  ...
# Subtest: Responsive Layout Engine Suite
    # Subtest: should define valid breakpoint constants
    ok 1 - should define valid breakpoint constants
      ---
      duration_ms: 0.828843
      type: 'test'
      ...
    # Subtest: should correctly classify screen modes based on viewport width
    ok 2 - should correctly classify screen modes based on viewport width
      ---
      duration_ms: 0.259962
      type: 'test'
      ...
    # Subtest: should evaluate device view booleans accurately
    ok 3 - should evaluate device view booleans accurately
      ---
      duration_ms: 0.209011
      type: 'test'
      ...
    # Subtest: should handle default arguments and window fallbacks for screen detection
    ok 4 - should handle default arguments and window fallbacks for screen detection
      ---
      duration_ms: 1.476735
      type: 'test'
      ...
    # Subtest: should exercise scrollToContentTop with mock elements and document query fallback
    ok 5 - should exercise scrollToContentTop with mock elements and document query fallback
      ---
      duration_ms: 1.415798
      type: 'test'
      ...
    # Subtest: should sync screen mode attributes on DOM elements
    ok 6 - should sync screen mode attributes on DOM elements
      ---
      duration_ms: 0.265387
      type: 'test'
      ...
    # Subtest: should setup and cleanup responsive window listeners
    ok 7 - should setup and cleanup responsive window listeners
      ---
      duration_ms: 0.287522
      type: 'test'
      ...
    # Subtest: should verify modular responsive CSS files exist and contain required anti-overlap rules
    ok 8 - should verify modular responsive CSS files exist and contain required anti-overlap rules
      ---
      duration_ms: 1.196232
      type: 'test'
      ...
    # Subtest: should attach properties to window in browser environment
    ok 9 - should attach properties to window in browser environment
      ---
      duration_ms: 0.362883
      type: 'test'
      ...
    1..9
ok 8 - Responsive Layout Engine Suite
  ---
  duration_ms: 8.056067
  type: 'test'
  ...
# Subtest: Storage Module Suite
    # Subtest: should return a valid clean database template
    ok 1 - should return a valid clean database template
      ---
      duration_ms: 2.107257
      type: 'test'
      ...
    # Subtest: should validate database schema accurately
    ok 2 - should validate database schema accurately
      ---
      duration_ms: 0.267776
      type: 'test'
      ...
    # Subtest: should persist data to both primary cache and autosave keys
    ok 3 - should persist data to both primary cache and autosave keys
      ---
      duration_ms: 0.453036
      type: 'test'
      ...
    # Subtest: should handle storage errors gracefully in saveDataToStorage
    ok 4 - should handle storage errors gracefully in saveDataToStorage
      ---
      duration_ms: 0.746702
      type: 'test'
      ...
    # Subtest: should load data prioritizing autosaved JSON export on startup
    ok 5 - should load data prioritizing autosaved JSON export on startup
      ---
      duration_ms: 0.468828
      type: 'test'
      ...
    # Subtest: should clear local memory keys safely and catch errors
    ok 6 - should clear local memory keys safely and catch errors
      ---
      duration_ms: 0.281758
      type: 'test'
      ...
    # Subtest: should create valid plain JSON export package
    ok 7 - should create valid plain JSON export package
      ---
      duration_ms: 0.207028
      type: 'test'
      ...
    # Subtest: should create encrypted backup and parse it back upon import
    ok 8 - should create encrypted backup and parse it back upon import
      ---
      duration_ms: 94.541312
      type: 'test'
      ...
    # Subtest: should setup exit autosave event listeners on window and document
    ok 9 - should setup exit autosave event listeners on window and document
      ---
      duration_ms: 0.511667
      type: 'test'
      ...
    # Subtest: should exercise createMemoryStorage adapter methods and properties
    ok 10 - should exercise createMemoryStorage adapter methods and properties
      ---
      duration_ms: 0.398528
      type: 'test'
      ...
    # Subtest: should verify isStorageAvailable under diverse window environments
    ok 11 - should verify isStorageAvailable under diverse window environments
      ---
      duration_ms: 0.415968
      type: 'test'
      ...
    # Subtest: should resolve universal storage with proper cascade priority
    ok 12 - should resolve universal storage with proper cascade priority
      ---
      duration_ms: 0.352909
      type: 'test'
      ...
    # Subtest: should request persistent storage permission via StorageManager API
    ok 13 - should request persistent storage permission via StorageManager API
      ---
      duration_ms: 1.443432
      type: 'test'
      ...
    # Subtest: should check storage quota and persistence state safely
    ok 14 - should check storage quota and persistence state safely
      ---
      duration_ms: 0.48823
      type: 'test'
      ...
    # Subtest: should attach properties to window in browser environment
    ok 15 - should attach properties to window in browser environment
      ---
      duration_ms: 0.598249
      type: 'test'
      ...
    1..15
ok 9 - Storage Module Suite
  ---
  duration_ms: 106.41713
  type: 'test'
  ...
# Subtest: UI Helpers Suite
    # Subtest: should calculate next and previous months with proper year rollover
    ok 1 - should calculate next and previous months with proper year rollover
      ---
      duration_ms: 0.939658
      type: 'test'
      ...
    # Subtest: should format YYYY-MM into human-readable month labels and handle fallbacks
    ok 2 - should format YYYY-MM into human-readable month labels and handle fallbacks
      ---
      duration_ms: 15.351645
      type: 'test'
      ...
    # Subtest: should simulate DOM operations without crashing in headless environment
    ok 3 - should simulate DOM operations without crashing in headless environment
      ---
      duration_ms: 2.432145
      type: 'test'
      ...
    # Subtest: should gracefully handle missing DOM elements in ui functions
    ok 4 - should gracefully handle missing DOM elements in ui functions
      ---
      duration_ms: 0.325048
      type: 'test'
      ...
    # Subtest: should handle headless environment safely when document is undefined
    ok 5 - should handle headless environment safely when document is undefined
      ---
      duration_ms: 0.152707
      type: 'test'
      ...
    # Subtest: should wire clear buttons, handle clicking, typing, and Escape key in setupInputClearButtons
    ok 6 - should wire clear buttons, handle clicking, typing, and Escape key in setupInputClearButtons
      ---
      duration_ms: 0.843328
      type: 'test'
      ...
    # Subtest: should attach properties to window in browser environment
    ok 7 - should attach properties to window in browser environment
      ---
      duration_ms: 0.468413
      type: 'test'
      ...
    1..7
ok 10 - UI Helpers Suite
  ---
  duration_ms: 22.064993
  type: 'test'
  ...
1..10
# tests 131
# suites 0
# pass 131
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 5387.486837
# start of coverage report
# -----------------------------------------------------------------------------
# file                 | line % | branch % | funcs % | uncovered lines
# -----------------------------------------------------------------------------
# app.js               | 100.00 |    83.02 |   88.29 | 
# js                   |        |          |         | 
#  constants.js        | 100.00 |   100.00 |  100.00 | 
#  crypto.js           | 100.00 |    91.67 |  100.00 | 
#  currencies.js       | 100.00 |    90.32 |  100.00 | 
#  financials.js       | 100.00 |    83.56 |   92.19 | 
#  responsive.js       | 100.00 |    93.62 |  100.00 | 
#  storage.js          | 100.00 |    90.08 |  100.00 | 
#  ui.js               | 100.00 |    92.78 |  100.00 | 
# tests                |        |          |         | 
#  app.test.js         |  99.33 |    94.74 |   95.24 | 6-7 152-153 178 225 736
#  constants.test.js   | 100.00 |   100.00 |  100.00 | 
#  crypto.test.js      |  98.70 |    81.48 |  100.00 | 6-7
#  currencies.test.js  | 100.00 |    77.78 |  100.00 | 
#  encryption.test.js  |  97.37 |    80.00 |  100.00 | 7-8
#  financials.test.js  | 100.00 |   100.00 |  100.00 | 
#  integration.test.js |  97.29 |    91.84 |   90.91 | 7-8 59-61 91-92 242-243
#  responsive.test.js  |  99.57 |    90.00 |  100.00 | 95
#  storage.test.js     |  99.55 |    98.11 |   90.74 | 6-7
#  ui.test.js          |  99.67 |    89.13 |   97.22 | 83
# -----------------------------------------------------------------------------
# all files            |  99.61 |    88.47 |   94.34 | 
# -----------------------------------------------------------------------------
# end of coverage report
```
</details>
