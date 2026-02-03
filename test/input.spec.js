import { expect } from "chai";
import { isGoodInput } from "../src/tools.js";
import assert from 'assert'

describe('isGoodInput() függvény', () => {
    it('35-re true', () => {
        const input = 35
        const actual = isGoodInput(input)
        expect(actual).to.equal(true)
    })
    it('30-re true', () => {
        const input = 30
        const actual = isGoodInput(input)
        expect(actual).to.equal(true)
    })
    it('30.4-re true', () => {
        const input = 30.4
        const actual = isGoodInput(input)
        expect(actual).to.equal(true)
    })
    it('30a-ra false', () => {
        const input = '30a'
        const actual = isGoodInput(input)
        expect(actual).to.equal(false)
    })
    it('abc-re false', () => {
        const input = '30a'
        const actual = isGoodInput(input)
        expect(actual).to.equal(false)
    })
})

