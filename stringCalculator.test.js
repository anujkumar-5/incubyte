const assert = require('assert');
const StringCalculator = require('./stringCalculator');

describe('StringCalculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new StringCalculator();
  });

  describe('Basic functionality', () => {
    it('should return 0 for empty string', () => {
      assert.strictEqual(calculator.Add(''), 0);
    });

    it('should return the number itself for single number', () => {
      assert.strictEqual(calculator.Add('1'), 1);
      assert.strictEqual(calculator.Add('5'), 5);
    });

    it('should return sum for two comma-separated numbers', () => {
      assert.strictEqual(calculator.Add('1,2'), 3);
      assert.strictEqual(calculator.Add('10,20'), 30);
    });
  });

  describe('Unknown amount of numbers', () => {
    it('should handle multiple comma-separated numbers', () => {
      assert.strictEqual(calculator.Add('1,2,3'), 6);
      assert.strictEqual(calculator.Add('1,2,3,4,5'), 15);
      assert.strictEqual(calculator.Add('10,20,30,40'), 100);
    });
  });

  describe('Newline delimiter support', () => {
    it('should handle newlines between numbers', () => {
      assert.strictEqual(calculator.Add('1\n2,3'), 6);
      assert.strictEqual(calculator.Add('1\n2\n3'), 6);
      assert.strictEqual(calculator.Add('10\n20,30'), 60);
    });
  });

  describe('Custom delimiter support', () => {
    it('should support single character custom delimiter', () => {
      assert.strictEqual(calculator.Add('//;\n1;2'), 3);
      assert.strictEqual(calculator.Add('//|\n1|2|3'), 6);
      assert.strictEqual(calculator.Add('//:\n5:10:15'), 30);
    });

    it('should support delimiter of any length', () => {
      assert.strictEqual(calculator.Add('//[***]\n1***2***3'), 6);
      assert.strictEqual(calculator.Add('//[::]\n5::10::15'), 30);
      assert.strictEqual(calculator.Add('//[|||]\n2|||3|||4'), 9);
    });

    it('should support multiple delimiters', () => {
      assert.strictEqual(calculator.Add('//[*][%]\n1*2%3'), 6);
      assert.strictEqual(calculator.Add('//[|][;]\n1|2;3'), 6);
    });

    it('should support multiple delimiters with varying lengths', () => {
      assert.strictEqual(calculator.Add('//[**][%%]\n1**2%%3'), 6);
      assert.strictEqual(calculator.Add('//[***][###]\n5***10###15'), 30);
    });

    it('should handle special regex characters in delimiters', () => {
      assert.strictEqual(calculator.Add('//[*]\n1*2*3'), 6);
      assert.strictEqual(calculator.Add('//[.]\n1.2.3'), 6);
      assert.strictEqual(calculator.Add('//[+]\n1+2+3'), 6);
    });
  });

  describe('Negative numbers handling', () => {
    it('should throw exception for single negative number', () => {
      assert.throws(
        () => calculator.Add('-1'),
        { message: 'negatives not allowed: -1' }
      );
    });

    it('should throw exception for multiple negative numbers', () => {
      assert.throws(
        () => calculator.Add('1,-2,-3'),
        { message: 'negatives not allowed: -2, -3' }
      );
    });

    it('should throw exception showing all negative numbers', () => {
      assert.throws(
        () => calculator.Add('-1,-2,3,-4'),
        { message: 'negatives not allowed: -1, -2, -4' }
      );
    });

    it('should throw exception with custom delimiter and negatives', () => {
      assert.throws(
        () => calculator.Add('//;\n1;-2;3'),
        { message: 'negatives not allowed: -2' }
      );
    });
  });

  describe('Numbers greater than 1000', () => {
    it('should ignore numbers greater than 1000', () => {
      assert.strictEqual(calculator.Add('2,1001'), 2);
      assert.strictEqual(calculator.Add('1000,1001,2'), 1002);
      assert.strictEqual(calculator.Add('5,10,1500'), 15);
    });

    it('should include 1000 but not 1001', () => {
      assert.strictEqual(calculator.Add('1000,1001'), 1000);
    });

    it('should work with custom delimiters and large numbers', () => {
      assert.strictEqual(calculator.Add('//;\n1;2000;3'), 4);
      assert.strictEqual(calculator.Add('//[***]\n1***2000***3'), 4);
    });
  });

  describe('Edge cases', () => {
    it('should handle only zeros', () => {
      assert.strictEqual(calculator.Add('0,0,0'), 0);
    });

    it('should handle spaces around numbers', () => {
      assert.strictEqual(calculator.Add('1, 2, 3'), 6);
    });

    it('should handle complex combination', () => {
      assert.strictEqual(
        calculator.Add('//[***][##]\n1***2##3\n4,5'),
        15
      );
    });

    it('should handle large amount of numbers', () => {
      const numbers = Array.from({ length: 100 }, (_, i) => i + 1).join(',');
      assert.strictEqual(calculator.Add(numbers), 5050);
    });
  });
});