import { render, fireEvent } from '@testing-library/vue'
import { describe, it, expect } from 'vitest'
import CounterControls from './CounterControls.vue'

describe('CounterControls', () => {
    it('emits event "increase" onclick +1', async () => {
        const { getByText, emitted } = render(CounterControls)

        const plusButton = getByText('+1')
        await fireEvent.click(plusButton)

        expect(emitted().increase).toBeTruthy()
        expect(emitted().increase.length).toBe(1)
    })

    it('emits event "decrease" onclick -1', async () => {
        const { getByText, emitted } = render(CounterControls)

        const minusButton = getByText('-1')
        await fireEvent.click(minusButton)

        expect(emitted().decrease).toBeTruthy()
        expect(emitted().decrease.length).toBe(1)
    })

    it ('emits event "reset" onclick reset button', async () => {
        const { getByTestId, emitted } = render(CounterControls)

        const resetButton = getByTestId('counter-reset')
        expect(resetButton).not.toBeNull()

        if (resetButton) {
            await fireEvent.click(resetButton)
            expect(emitted().reset).toBeTruthy()
            expect(emitted().reset.length).toBe(1)
        }
    })
})
