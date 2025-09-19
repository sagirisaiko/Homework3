/* 1. Reverse a number */
function reverseNumber(n) {
  const sign = Math.sign(n);
  const s = String(Math.abs(n)).split("").reverse().join("");
  return sign * parseInt(s, 10);
}

/* 2. Check palindrome (ignore non-alphanumerics & case) */
function isPalindrome(str) {
  const s = String(str).toLowerCase().replace(/[^a-z0-9]/g, "");
  return s === [...s].reverse().join("");
}

/* 3. All combinations (continuous substrings) of a string */
function allSubstrings(str) {
  const out = [];
  for (let i = 0; i < str.length; i++) {
    for (let j = i + 1; j <= str.length; j++) {
      out.push(str.slice(i, j));
    }
  }
  return out;
}

/* 4. Letters of a string in alphabetical order */
function alphabetize(str) {
  return [...str].sort().join("");
}

/* 5. Capitalize first letter of each word */
function titleCase(str) {
  return String(str)
    .split(/\s+/)
    .map(w => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

/* 6. Longest word in a string */
function longestWord(str) {
  const words = String(str).match(/[A-Za-z]+/g) || [];
  return words.reduce((a, b) => (b.length > a.length ? b : a), "");
}

/* 7. Count vowels (a,e,i,o,u) */
function countVowels(str) {
  const m = String(str).toLowerCase().match(/[aeiou]/g);
  return m ? m.length : 0;
}

/* 8. Prime check */
function isPrime(n) {
  n = Math.floor(n);
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

/* 9. Return JS typeof (as-is per spec) */
function jsTypeOf(x) {
  return typeof x; // object, boolean, function, number, string, undefined
}

/* 10. Identity matrix n x n */
function identityMatrix(n) {
  const M = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
  );
  return M;
}

/* 11. Second lowest and second greatest numbers in an array */
function secondLowestGreatest(arr) {
  const uniq = [...new Set(arr)].sort((a, b) => a - b);
  if (uniq.length < 2) return null; // not enough distinct numbers
  return [uniq[1], uniq[uniq.length - 2]];
}

/* 12. Perfect number check */
function isPerfectNumber(n) {
  if (n <= 1) return false;
  let sum = 1;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      sum += i;
      if (i * i !== n) sum += n / i;
    }
  }
  return sum === n;
}

/* 13. Factors of a positive integer */
function factors(n) {
  n = Math.abs(Math.floor(n));
  if (n === 0) return [];
  const small = [], large = [];
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      small.push(i);
      if (i * i !== n) large.push(n / i);
    }
  }
  return small.concat(large.reverse());
}

/* 14. Convert amount to coins (greedy by given coins) */
function amountToCoins(amount, coins = [25, 10, 5, 2, 1]) {
  const out = [];
  for (const c of coins.sort((a, b) => b - a)) {
    while (amount >= c) {
      out.push(c);
      amount -= c;
    }
  }
  return out;
}

/* 15. Compute b^n */
function power(b, n) {
  return b ** n;
}

/* 16. Extract unique characters (preserve order) */
function uniqueChars(str) {
  const seen = new Set();
  let out = "";
  for (const ch of str) {
    if (!seen.has(ch)) {
      seen.add(ch);
      out += ch;
    }
  }
  return out;
}

/* 17. Number of occurrences of each letter */
function letterCounts(str) {
  const counts = Object.create(null);
  for (const ch of str) {
    if (/[A-Za-z]/.test(ch)) {
      const k = ch;
      counts[k] = (counts[k] || 0) + 1;
    }
  }
  return counts;
}

/* 18. Binary search (array should be sorted ascending) */
function binarySearch(arr, target) {
  let l = 0, r = arr.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] === target) return m;
    if (arr[m] < target) l = m + 1;
    else r = m - 1;
  }
  return -1;
}

/* 19. Elements larger than a number */
function largerThan(arr, num) {
  return arr.filter(x => x > num);
}

/* 20. Random string id of given length */
function randomId(len, chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789") {
  let s = "";
  for (let i = 0; i < len; i++) {
    s += chars[Math.floor(Math.random() * chars.length)];
  }
  return s;
}

/* 21. All subsets of fixed length k (combinations) */
function kSubsets(arr, k) {
  const res = [];
  function backtrack(start, path) {
    if (path.length === k) {
      res.push(path.slice());
      return;
    }
    for (let i = start; i < arr.length; i++) {
      path.push(arr[i]);
      backtrack(i + 1, path);
      path.pop();
    }
  }
  backtrack(0, []);
  return res;
}

/* 22. Count occurrences of a given letter in string */
function countLetter(str, letter) {
  let cnt = 0;
  for (const ch of str) if (ch === letter) cnt++;
  return cnt;
}

/* 23. First non-repeated character */
function firstNonRepeatedChar(str) {
  const map = Object.create(null);
  for (const ch of str) map[ch] = (map[ch] || 0) + 1;
  for (const ch of str) if (map[ch] === 1) return ch;
  return null;
}

/* 24. Bubble sort (descending to match sample) */
function bubbleSortDesc(arr) {
  const a = arr.slice();
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] < a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
    }
  }
  return a;
}

/* 25. Longest country name */
function Longest_Country_Name(countries) {
  return countries.reduce((a, b) => (b.length > a.length ? b : a), "");
}

/* 26. Longest substring without repeating characters */
function longestNoRepeatSubstring(s) {
  const last = new Map();
  let start = 0, bestStart = 0, bestLen = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (last.has(ch) && last.get(ch) >= start) {
      start = last.get(ch) + 1;
    }
    last.set(ch, i);
    if (i - start + 1 > bestLen) {
      bestLen = i - start + 1;
      bestStart = start;
    }
  }
  return s.slice(bestStart, bestStart + bestLen);
}

/* 27. Longest palindromic substring */
function longestPalindrome(s) {
  if (s.length < 2) return s;
  let best = s[0];
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    return s.slice(l + 1, r);
  };
  for (let i = 0; i < s.length; i++) {
    const p1 = expand(i, i);
    if (p1.length > best.length) best = p1;
    const p2 = expand(i, i + 1);
    if (p2.length > best.length) best = p2;
  }
  return best;
}

/* 28. Pass a function as parameter */
function applyFunction(fn, ...args) {
  return fn(...args);
}

/* 29. Get the function name */
function getFunctionName(fn) {
  return fn.name || "(anonymous)";
}