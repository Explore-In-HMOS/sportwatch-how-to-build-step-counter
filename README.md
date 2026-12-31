> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS Index](https://github.com/Explore-In-HMOS/hmos-index).
>
> **Catalog:** See this project with related samples on the [catalog website](https://explore-in-hmos.github.io/projects/sportwatch-how-to-build-step-counter/), or [browse all samples](https://explore-in-hmos.github.io/). New here? Read the [introduction article](https://medium.com/huawei-developers/600-open-source-samples-for-building-harmonyos-apps-24bbb370caf6).

# How To Build Step Counter
This app shows how to build step counter.

# Preview

<div>
  <img src="screenshots/1.png" width="25%">
</div>

# Use Cases

- Step counter with start, stop, and pause actions.
- Automatically handle when app goes to background.

# Technology

## Stack

- **Languages**: HML, JS
- **Frameworks**: 6.1.1(24)
- **Tools**: DevEco Studio Version 6.1.1.280
- **Libraries**:
    - `@system.sensor`
    - `@system.storage`

## Required Permissions

- `ohos.permission.ACTIVITY_MOTION`
  > To get step count

# Directory Structure

```
/entry/src/main/js
└───MainAbility
    │   app.js
    ├───common
    │   └───js
    │           stepCounter.js
    │           util.js
    └───pages
        └───index
                index.css
                index.hml
                index.js
```

# Constraints and Restrictions

## Supported Device

* Huawei SportWatch devices

# License

**How To Build Step Counter** is distributed under the terms of the MIT License.
See the [LICENSE](./LICENSE) for more information.
