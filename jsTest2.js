let n = 5;

for (let i = 0; i < n; i++) {

    for (let s = 0; s < i; s++) {
        process.stdout.write(" ");
    }

    let num = 1;
    let row = n - i - 1;

    for (let j = 0; j <= row; j++) {
        process.stdout.write(num + " ");
        num = num * (row - j) / (j + 1);
    }

    console.log();
}
