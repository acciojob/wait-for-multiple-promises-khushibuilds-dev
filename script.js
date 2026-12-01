//your JS code here. If required.
const output = document.getElementById("output");

// 1. Add the default "Loading..." row spanning 2 columns immediately
output.innerHTML = `
  <tr id="loading">
    <td colspan="2" class="text-center">Loading...</td>
  </tr>
`;

// 2. Helper function to create a promise with a random delay (1 to 3 seconds)
function createRandomPromise(promiseName) {
  const startTime = performance.now();
  const delay = Math.floor(Math.random() * 2000) + 1000;

  return new Promise((resolve) => {
    setTimeout(() => {
      const endTime = performance.now();
      const timeTaken = ((endTime - startTime) / 1000).toFixed(3);
      resolve({ name: promiseName, time: timeTaken });
    }, delay);
  });
}

// 3. Track total start time and create the 3 promises
const totalStartTime = performance.now();

const promise1 = createRandomPromise("Promise 1");
const promise2 = createRandomPromise("Promise 2");
const promise3 = createRandomPromise("Promise 3");

// 4. Resolve all promises and update the table
Promise.all([promise1, promise2, promise3]).then((results) => {
  const totalEndTime = performance.now();
  const totalTime = ((totalEndTime - totalStartTime) / 1000).toFixed(3);

  // Remove the "Loading..." row
  output.innerHTML = "";

  // Populate Promise 1, Promise 2, and Promise 3 rows
  results.forEach((result) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${result.name}</td>
      <td>${result.time}</td>
    `;
    output.appendChild(row);
  });

  // Populate the Total row
  const totalRow = document.createElement("tr");
  totalRow.innerHTML = `
    <td>Total</td>
    <td>${totalTime}</td>
  `;
  output.appendChild(totalRow);
});
