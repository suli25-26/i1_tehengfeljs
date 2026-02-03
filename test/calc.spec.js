/*
* File: calc.spec.js
* Author: Csendes Dóra
* Copyright: 2026, Csendes Dóra
* Group: Szoft I-N
* Date: 2026-02-03
* Github: https://github.com/csendes12345/
* Licenc: MIT
*/

import { expect } from "chai";
import { calcSurface } from "../src/tools.js";
import assert from 'assert'

describe('calcSurface() függvény', () => {
    it('30, 35-re 12252.21', () => {
        const radius = 30
        const height = 35
        const expected = 12252.21
        const actual = calcSurface(radius, height)
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 eltérés megengedett")
    })
    it('122, 195-re 242995.90', () => {
        const radius = 122
        const height = 195
        const expected = 242995.9
        const actual = calcSurface(radius, height)
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 eltérés megengedett")
    })
    it('1, 35-re 226.19', () => {
        const radius = 1
        const height = 35
        const expected = 226.19
        const actual = calcSurface(radius, height)
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 eltérés megengedett")
    })
    it('30, 1-re 5843.36', () => {
        const radius = 30
        const height = 1
        const expected = 5843.36
        const actual = calcSurface(radius, height)
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 eltérés megengedett")
    })
    it('10000000, 35-re 628320729832816.1', () => {
        const radius = 10000000
        const height = 35
        const expected = 628320729832816.1
        const actual = calcSurface(radius, height)
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 eltérés megengedett")
    })
    it('30, 10000000-re 1884961247.02', () => {
        const radius = 30
        const height = 10000000
        const expected = 1884961247.02
        const actual = calcSurface(radius, height)
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 eltérés megengedett")
    })
})

describe('calcSurface() hiba', () => {
    it('10000001, 35-re Hiba', () => {
        const radius = 10000001
        const height = 35
        assert.throws(() => {
            calcSurface(radius, height)
        })
    })    
    it('30, 10000001-re Hiba', () => {
        const radius = 10
        const height = 10000001
        assert.throws(() => {
            calcSurface(radius, height)
        })
    })    
    it('0, 35-re Hiba', () => {
        const radius = 0
        const height = 35
        assert.throws(() => {
            calcSurface(radius, height)
        })
    })
    it('30, 0-re Hiba', () => {
        const radius = 30
        const height = 0
        assert.throws(() => {
            calcSurface(radius, height)
        })
    })
})

