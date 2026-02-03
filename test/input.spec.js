/*
* File: input.spec.js
* Author: Csendes Dóra
* Copyright: 2026, Csendes Dóra
* Group: Szoft I-N
* Date: 2026-02-03
* Github: https://github.com/csendes12345/
* Licenc: MIT
*/

import { expect } from "chai";
import { isGoodInput } from "../src/tools.js";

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

