# How To Build Step Counter

SportWatch codelab that counts the steps of a workout with the `@system.sensor` step counter. One page shows the step count with Start/Pause and Stop buttons, and saves the workout state with `@system.storage` so it can continue when the app is opened again. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `entry/src/main/config.json` |
| Language | JavaScript with HML and CSS (lite JS framework, `apiType: "faMode"`). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | compatible and target 6.1.1(24) (`build-profile.json5`) |
| System modules | `@system.sensor` (`subscribeStepCounter`, `unsubscribeStepCounter`), `@system.storage`, `@system.authority` (`requestPermissionsFromUser`) |
| Permissions | `ohos.permission.ACTIVITY_MOTION`, also requested at runtime before the sensor starts |
| Tested on | Huawei SportWatch devices (README, no models named) |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | Bundle name, device type, ability, page list, permissions |
| `entry/src/main/js/MainAbility/pages/index/index.js` | Workout state, permission request, start/pause/stop logic |
| `entry/src/main/js/MainAbility/pages/index/index.hml`, `index.css` | Layout and style |
| `entry/src/main/js/MainAbility/common/js/stepCounter.js` | Sensor subscription and step delta calculation |
| `entry/src/main/js/MainAbility/common/js/util.js` | Storage helpers `readValue`, `writeValue`, `deleteValue` |

## How counting works

- The sensor returns a running total, so `stepCounter.js` keeps the last reading in `lastStepSensor` and adds the difference to `workoutSteps`. `-1` means "no reading yet". A total lower than the last one is treated as a counter reset.
- `startStepSensor` uses `this` from the page: call it as `startStepSensor.bind(this)()`.
- Stored keys: `workoutRunning`, `lastStepSensor`, `workoutSteps`. When a running workout is restored, steps taken while the app was closed are included in the next difference.
- Pause keeps `workoutSteps` and resets `lastStepSensor`, so steps during a pause are not counted.
- `readValue()` returns synchronously, before a late `storage.get` callback could change the result. It only restores state if the callback runs inside the `get` call.
- `endWorkout()` only works while the workout is running: Stop does nothing after Pause.

## Build and run

1. Open the repository root in DevEco Studio 6.1.1 or later (`modelVersion` in `hvigor/hvigor-config.json5`) and let it sync.
2. Step data needs a physical SportWatch. The Previewer has no sensor data.
3. `signingConfigs` in `build-profile.json5` is empty. Configure signing locally before installing on a watch: [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).
4. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools. The repo has no automated tests.

## Conventions

- Lite JS only: `@system.*` modules, no `@kit.*` or `@ohos.*` imports, no ArkUI components.
- Call `stopStepSensor()` whenever counting stops; the subscription keeps the sensor running.
- Storage values are strings: convert on read and write.
- Write "SportWatch" in this repo. Keep `liteWearable` in `config.json` and the bundle name as they are: they are identifiers.
- Write "HarmonyOS" with no suffix or other spelling.
- The first line of `README.md` is the catalog index note; keep it first.
- How-to titles use "How To ..." with every word capitalized.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.
