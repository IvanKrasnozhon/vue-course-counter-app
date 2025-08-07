import { render } from '@testing-library/vue'
import { describe, it, expect } from 'vitest'
import CounterDisplay from './CounterDisplay.vue'

describe('CounterDisplay', () => {
  it('shows correct count value', async () => {
    const { getByText} = render(CounterDisplay, {
        props: {count: 3}
    })
    getByText('3')
  })

    it("class big is not added if count <=5", () => {
        const{container} = render(CounterDisplay, {
            props: {count:5}
        })

        const div = container.querySelector('.display')
        expect(div?.classList.contains('big')).toBe(false)
    })

    it("class big is added if count > 5", () => {
        const{container} = render(CounterDisplay, {
            props: {count: 6}
        })

        const div = container.querySelector('.display')
        expect(div?.classList.contains('big')).toBe(true)
    })
  })