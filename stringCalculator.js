class StringCalculator {
  Add(numbers) {
    if (numbers === '') {
      return 0;
    }

    let delimiter = /,|\n/;
    let numbersString = numbers;

    if (numbers.startsWith('//')) {
      const delimiterEndIndex = numbers.indexOf('\n');
      const delimiterSection = numbers.substring(2, delimiterEndIndex);
      numbersString = numbers.substring(delimiterEndIndex + 1);

      // Handle multiple delimiters with any length
      if (delimiterSection.startsWith('[')) {
        const delimiters = [];
        const regex = /\[([^\]]+)\]/g;
        let match;
        
        while ((match = regex.exec(delimiterSection)) !== null) {
          delimiters.push(this.escapeRegExp(match[1]));
        }
        
        delimiter = new RegExp(delimiters.join('|'));
      } else {
        // Single character delimiter
        delimiter = new RegExp(this.escapeRegExp(delimiterSection));
      }
    }

    const numberArray = numbersString
      .split(delimiter)
      .map(n => n.trim())
      .filter(n => n !== '')
      .map(n => parseInt(n, 10));

    // Check for negative numbers
    const negatives = numberArray.filter(n => n < 0);
    if (negatives.length > 0) {
      throw new Error(`negatives not allowed: ${negatives.join(', ')}`);
    }

    return numberArray
      .filter(n => n <= 1000)
      .reduce((sum, num) => sum + num, 0);
  }

  escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

module.exports = StringCalculator;