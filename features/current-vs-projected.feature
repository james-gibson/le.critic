# language: en
#
# Trace: src/content/docs/progression.md, src/content/docs/postulates.md,
# src/content/docs/scans.md, src/content/guides/stacked-defence.md,
# src/pages/Scans.tsx, data/scans/exposure.json, upstream/rotations.jsonl,
# scripts/rotation-state.mjs, scripts/verify-publish.mjs
#
# This feature specifies the documentation contract that lets a reader tell a
# measurement from a projection. It describes the site as it is now and the two
# pages added for the current-state/projection split. Every Then is checkable at
# a URL, in the repository, or in the built artifact.

Feature: Current state and projection
  A number on this site is a value, a status and an assumption. The status decides
  whether the reader may treat it as evidence, so the documentation must carry it
  wherever a score is quoted.

  Background:
    Given the subject is le.critic, the documentation site that publishes its own gates
    And the receipt is data/scans/ with a SHA-256 per file in data/scans/manifest.json
    And the ledger is upstream/rotations.jsonl, append-only

  Scenario: Every score row states its status
    Given a page quotes an exposure score
    Then the row carries exactly one status: measured, projection or history
    And a measured row carries the receipt date
    And the status appears in the page and on /scans, not only in prose
    And the build refuses a receipt file whose hash does not match the manifest

  Scenario: A projection names the one input it changed
    Given a row is marked projection
    Then the page names the input that was changed from a measured row
    And the page states that no run was made against that configuration
    And the projection is never counted in a total with the measured rows
    Examples:
      | row                        | changed input            | status     |
      | wildcards-closed projection| wildcard closed, exec kept | projection |
      | stacked edge, WAN-widened  | bind widened              | projection |

  Scenario: Current surfaces are reported separately, never averaged
    Given the fleet is deployed with wildcard listeners
    And the ingress stack is deployed on loopback
    Then the fleet score and the stack score are both current
    And no page states the stack score as the fleet's score
    And no page averages the two into a single headline number

  Scenario: A history row says why it does not reproduce
    Given a measurement was taken against a configuration that no longer exists
    Then the row is marked history
    And the page says what changed
    And the row is excluded from the current position
    Examples:
      | run                         | changed fact                        |
      | wildcard :7777 offence      | nothing listens on that port today  |

  Scenario: The progression endpoints are receipted or labelled
    Given the research conversation states a progression of 81, 60-73 and 19
    When a page quotes that progression
    Then any endpoint that matches the receipt is named as the same surface with its date
    And any endpoint absent from the receipt is labelled unverified
    And the page names the plausible rubric vintage when the numbers do not match
    And no approximate figure is printed as measured

  Scenario: A decomposed drop is not a measurement
    Given the page /docs/progression splits a drop into bands
    Then every band is marked projection
    And the page states that the bands are not additive
    And the page names the one endpoint that reconciles with the receipt

  Scenario: The node-count tiers are labelled
    Given the page /docs/postulates states the design's capability by node count
    Then one node is marked the current deployment and claims no security boundary
    And two, three and four-or-more are marked projected
    And each tier names the prior-art bound it rests on
    And no page claims a mesh is running

  Scenario: The ledger head in prose matches the ledger
    Given the page /docs/common-arguments states a rotation count and head
    When the site is built
    Then the count and head equal those derived from upstream/rotations.jsonl
    And the distance equals the distance the rotation gate prints
    And a mismatch is a documentation drift, not a stale page

  Scenario: Failing postulates are named before any model
    Given the page /docs/postulates
    Then it lists each postulate with its prior-art impossibility
    And it states the curve the postulate predicts
    And it states the current state of that row in this repository
    And a row with no test is marked projected, never pass

  Scenario: A postulate does not move the charts
    Given a postulate marked projected
    When the build regenerates src/data/charts.json
    Then the committed summary is byte-identical to the previous build
    And the postulates page is not counted among the pages the freshness gate stamps
    And a postulate that gains a test is promoted on the page, not in the model by prose

  Scenario: A projection cannot be promoted by repetition
    Given a number that appears on more than one page
    Then every page states the same status for it
    And a page that quotes the number without a status is a defect
    And /docs/progression is the single ledger of which row is which

  Scenario: A controlled verdict names its control
    Given the page /charts scores a mode twice
    Then the undefended and controlled columns both come from the model
    And each control is a parameter with its value shown
    And a mode with no control stays at its undefended verdict

  Scenario: The test harness has no todo
    Given npm run test:model
    Then the run reports zero todo tests
    And every property that was todo fails the run as a regression

  Scenario: A chart states its axis unit
    Given the page /charts draws a series
    Then the axis unit is named as imaginary distance, not degrees
    And the page says 360 is the phase period, not a ceiling on the distance
    And the page names what wrapping the distance would hide

  Scenario: The two new pages are reachable and listed
    Then /docs/progression and /docs/postulates each have a prerendered shell
    And both appear in dist/llms.txt
    And both appear in the sitemap
    And each links only to routes that exist
