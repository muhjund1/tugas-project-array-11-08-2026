const santri = ["Asep", "Agus", "Parno", "Sukadi", "Lukito"];
console.log("Jawaban nomor 1: " + santri.length);

console.log("Jawaban nomor 2: " + santri[0]);

console.log("Jawaban nomor 3: Santri terakhir adalah: " + santri[4]);

for (let i = 0; i < santri.length; i++) {
	console.log(`Santri ke-${i + 1}: ${santri[i]}`);
}
