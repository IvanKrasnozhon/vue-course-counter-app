import { render, fireEvent} from '@testing-library/vue'
import { describe, it, expect } from 'vitest'
import App from './App.vue'

describe('App.vue', () => {
    it('resets, increases and decreases couner after clicks', async () => {
        const { getByTestId } = render(App)

        const plusButton = getByTestId('counter-increase')
        const minusButton = getByTestId('counter-decrease')
        const resetButton = getByTestId('counter-reset')
        const display = getByTestId('counter-display')

        expect(display).not.toBeNull()

        if (display) {
            await fireEvent.click(plusButton)
            let text = display.textContent?.trim()
            expect(text).toBe('1')

            await fireEvent.click(minusButton)
            text = display.textContent?.trim()
            expect(text).toBe('0')

            for(let i = 0; i < 4; i++)
            {
                await fireEvent.click(plusButton)
            }
            
            await fireEvent.click(resetButton)
            text = display.textContent?.trim()
            expect(text).toBe('0')
        }
    })
})
