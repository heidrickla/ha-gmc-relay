# GMC Relay for Home Assistant

A Home Assistant app that receives a GQ GMC Geiger counter's WiFi upload on port 80, turns it into Home Assistant sensors through MQTT discovery, and forwards it to gmcmap.com so the public map keeps updating. A sidebar panel graphs the history it keeps.

[![Add the repository to Home Assistant](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fheidrickla%2Fha-gmc-relay)
[![Open GMC Relay in Home Assistant](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/?addon=193d9a14_gmc_relay&repository_url=https%3A%2F%2Fgithub.com%2Fheidrickla%2Fha-gmc-relay)

## Screenshots

![The GMC Relay overview with a recent reading, past-year calendar and summary cards](docs/images/dashboard-overview-preview.png)

![The GMC Relay trend, hour-of-day and count distribution charts](docs/images/dashboard-trends-preview.png)

Both screenshots use synthetic counter readings.

Both are the committed panel rendered with synthetic readings.

## Requirements

| Need | Detail |
|---|---|
| Home Assistant | Supervised install (Home Assistant OS or Supervised) with apps (add-ons) |
| Platforms | amd64, aarch64 |
| MQTT | Mosquitto broker app and the MQTT integration, unless `webhook_id` is set |
| Counter | GQ GMC-320+, 500, 500+, 600 or 600+ with WiFi, on the same network |
| Port | 80 on the Home Assistant host, where the counter uploads |

## Setup

1. Install the Mosquitto broker app and set up the MQTT integration Home Assistant offers for it, if they are not there already.
2. Add this repository with the first button, then install GMC Relay with the second and start it. No option needs setting.
3. On the counter, set Website (Menu, WiFi, Website) to the Home Assistant host's LAN address.

Check the relay is up from any machine on the LAN, replacing `<host>` with the Home Assistant host's address:

```bash
curl http://<host>/healthz
```

It answers `ok`. The first counter to upload is accepted, and a Geiger counter device appears with `sensor.geiger_meter_cpm`, `sensor.geiger_meter_acpm`, `sensor.geiger_meter_usv` and `sensor.geiger_meter` (last reading).

## Troubleshooting

| Symptom | Fix |
|---|---|
| No device after the counter's next upload | The counter's Website must be the host's LAN address, not `www.gmcmap.com`; `log_level: debug` logs each request. |
| Log says no MQTT broker app is installed | Install the Mosquitto broker app and the MQTT integration; the relay finds the broker within 5 minutes. |
| Upload answered 403 | `counter_ids` is set and does not list the counter's `GID`. |

## Options

All optional.

| Option | Default | Effect |
|---|---|---|
| `counter_ids` | empty | Accepted counter `GID` values. Empty accepts the first counter to upload. |
| `forward` | on | Replay each upload to gmcmap.com. |
| `forward_url` | `https://www.gmcmap.com` | Where uploads are replayed. |
| `webhook_id` | empty | Send readings to this Home Assistant webhook instead of MQTT, for an existing template sensor. |
| `core_url` | `https://homeassistant:8123` | Where the webhook is posted. |
| `core_verify_tls` | on | Check Home Assistant's certificate for the webhook. |
| `log_level` | info | `debug` logs every request. |

The app's Documentation tab ([DOCS.md](gmc_relay/DOCS.md)) covers the entities, the panel, importing history and moving off a webhook template sensor.

## Documentation

| Document | Holds |
|---|---|
| [DOCS.md](gmc_relay/DOCS.md) | Entities, panel, importing history, webhook route |
| [docs/development.md](docs/development.md) | Checks, theme sync, pull requests |
| [CHANGELOG.md](gmc_relay/CHANGELOG.md) | Release notes |

## Licence

MIT, in [LICENSE](LICENSE).
