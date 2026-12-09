import storage from '@system.storage';

export function readValue(key, defaultValue) {
    let res = defaultValue

    storage.get({
        key: key,
        default: defaultValue,
        success: function (data) {
            console.info(`storage.get: |${key}|${data}|`)
            res = data
        },
        fail: function (data, code) {
            console.error(`storage.get fail: ${code}:${data}`);
        }
    });

    return res
}

export function writeValue(key, value) {
    storage.set({
        key: key,
        value: value,
        success: function () {
            console.info(`storage.set: |${key}|${value}|`);
        },
        fail: function (data, code) {
            console.error(`storage.set fail: ${code}:${data}`);
        }
    });
}

export function deleteValue(key) {
    storage.delete({
        key: key,
        success: function () {
            console.info(`storage.delete: |${key}|`);
        },
        fail: function (data, code) {
            console.error(`storage.delete fail: ${code}:${data}`);
        }
    });
}