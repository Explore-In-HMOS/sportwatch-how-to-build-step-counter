// @ts-ignore // just to not see 'cannot find module' error
import authority from '@system.authority';
import { startStepSensor, stopStepSensor } from '../../common/js/stepCounter';
import { deleteValue, readValue, writeValue } from '../../common/js/util';

export default {
    data: {
        workoutRunning: false,
        lastStepSensor: -1,
        workoutSteps: 0
    },
    onInit() {
        this.workoutRunning = readValue('workoutRunning', 'false') === 'true'
        this.lastStepSensor = Number.parseInt(readValue('lastStepSensor', '-1'))
        this.workoutSteps = Number.parseInt(readValue('workoutSteps', '0'))

        if (this.workoutRunning) {
            this.stepPermission()
        }
    },
    toggleWorkout() {
        if (this.workoutRunning) {
            this.stopWorkout()
        } else {
            this.stepPermission()
        }
    },
    startWorkout() {
        startStepSensor.bind(this)()
        this.workoutRunning = true
        writeValue('workoutRunning', String(this.workoutRunning))
    },
    stopWorkout() {
        stopStepSensor()
        this.lastStepSensor = -1
        this.workoutRunning = false
        writeValue('lastStepSensor', String(this.lastStepSensor))
        writeValue('workoutRunning', String(this.workoutRunning))
    },
    endWorkout() {
        if (this.workoutRunning) {
            stopStepSensor()

            this.workoutRunning = false
            this.lastStepSensor = -1
            this.workoutSteps = 0

            deleteValue('workoutRunning')
            deleteValue('lastStepSensor')
            deleteValue('workoutSteps')
        }
    },
    stepPermission() {
        authority.requestPermissionsFromUser({
            permission: 'ohos.permission.ACTIVITY_MOTION',
            success: () => {
                console.info(`stepPermission success`);
                this.startWorkout()
            },
            fail: (data, code) => {
                console.error(`stepPermission fail: ${data}:${code}`);
            }
        });
    }
};
