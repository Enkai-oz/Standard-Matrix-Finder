function parseMatrix(text) {
  return text.trim().split('\n').map(
    row => row.trim().split(/\s+/).map(Number)
  );
}

function multiplyMatrices(A, B) {
  let result = Array(A.length).fill(0)
    .map(() => Array(B[0].length).fill(0));

  for (let i = 0; i < A.length; i++)
    for (let j = 0; j < B[0].length; j++)
      for (let k = 0; k < B.length; k++)
        result[i][j] += A[i][k] * B[k][j];

  return result;
}

function invertMatrix(m) {
  let n = m.length;
  let I = [], C = [];

  for (let i = 0; i < n; i++) {
    I[i] = [];
    C[i] = [];
    for (let j = 0; j < n; j++) {
      I[i][j] = (i === j) ? 1 : 0;
      C[i][j] = m[i][j];
    }
  }

  for (let i = 0; i < n; i++) {
    let e = C[i][i];
    if (e === 0) throw "Matrix not invertible";

    for (let j = 0; j < n; j++) {
      C[i][j] /= e;
      I[i][j] /= e;
    }

    for (let ii = 0; ii < n; ii++) {
      if (ii === i) continue;
      let f = C[ii][i];
      for (let j = 0; j < n; j++) {
        C[ii][j] -= f * C[i][j];
        I[ii][j] -= f * I[i][j];
      }
    }
  }
  return I;
}

function matrixToString(M) {
  return M.map(row =>
    row.map(v => v.toFixed(2)).join(' ')
  ).join('\n');
}

function compute() {
  try {
    let A = parseMatrix(matrixA.value);
    let B = parseMatrix(matrixB.value);

    let invA = invertMatrix(A);
    let result = multiplyMatrices(invA, B);

    output.textContent =
      "Standard Matrix:\n\n" + matrixToString(result);
  } catch (e) {
    output.textContent = "Invalid matrix input.";
  }
}
