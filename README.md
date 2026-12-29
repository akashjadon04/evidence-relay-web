# Evidence Relay

A browser-local procurement evidence workspace for the Open Agentic Web Challenge. It compares fictional supplier documentation against weighted requirements and prepares an exportable review packet. The human retains the decision.

## Run

Requires Node.js for tests and Python 3 for the optional local server.

```sh
npm test
python3 -m http.server 8080
```

Open http://localhost:8080. The manual workspace works without a model key. To run the browser agent network, open AI model settings and connect an available provider with a key you control. Provider requests send conversation and relevant page data to the selected provider. No credentials are included in this repository.

## Network

The public entry point is `agent-manifest.json`. The resolved graph in `evidence_relay.network.json` defines a review lead, evidence analyst and packet editor. `site-actions.js` registers read, compare, shortlist and packet operations against the same state used by the page. The upstream browser runtime validates the graph and tool inputs. Writes are local to the current tab and require confirmation. No payment, approval, or external submission occurs.

## Validation and limits

Five automated tests check weighted scoring, invalid selection handling, packet construction, network validation and action availability. A browser run against a local OpenAI-compatible model executed the read-evidence action and returned the unverified Atlas accessibility item with its document ID. The manual interface was also checked on desktop and mobile. Provider behavior can vary. The example records are fictional and scores describe document coverage only. The workspace does not verify real vendor documents. A model provider and valid key are required for live model inference.

## Attribution

The browser runtime under `runtime/` comes from the Apache-2.0 licensed Cognizant AI Lab Open Agentic Web repository, https://github.com/cognizant-ai-labs/agentic-web . Its original license files are retained. Application code and synthetic fixtures are specific to Evidence Relay.
