import Sensor from '@system.sensor'
import { writeValue } from './util'

export function startStepSensor() {
    Sensor.subscribeStepCounter({
        success: (data) => {
            if (this.lastStepSensor === -1) {
                this.lastStepSensor = data.steps
                return
            }

            const newSensor = data.steps
            let delta = newSensor < this.lastStepSensor ? newSensor : newSensor - this.lastStepSensor

            if (delta > 0) {
                this.workoutSteps += delta
                this.lastStepSensor = newSensor

                writeValue('workoutSteps', this.workoutSteps.toString())
                writeValue('lastStepSensor', this.lastStepSensor.toString())
            }
        }
    })
}

export function stopStepSensor() {
    Sensor.unsubscribeStepCounter()
}