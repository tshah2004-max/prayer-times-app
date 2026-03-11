document.getElementById('search-button').addEventListener('click', () => {
    // 1. Grab all 4 values from the screen
    const city = document.getElementById('city-input').value;
    const country = document.getElementById('country-input').value;
    const month = document.getElementById('month-input').value;
    const year = document.getElementById('year-input').value;

    if (city && country) {
        // 2. Pass all 4 pieces of info to our function
        getPrayerTimes(city, country, month, year);
    } else {
        alert("Please enter city and country!");
    }
});

//the function to accept city, country, month, and year
async function getPrayerTimes(city, country, month, year) {
    try {
        const displayArea = document.getElementById('prayer-results');
        displayArea.innerHTML = "Loading...";

        // 3. DYNAMIC URL: We swapped out '2026' and '03' for ${year} and ${month}
        const response = await fetch(`https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=${city}&country=${country}&method=15&school=1`);
        const data = await response.json();

        // NEW CHECK: Compare what the API found vs what the user typed
        const foundCity = data.data[0].meta.timezone; 
        console.log("The API actually used this timezone:", foundCity);

        let tableHTML = `
            <table class="prayer-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Sunrise</th>
                        <th>Fajr</th>
                        <th>Dhuhr</th>
                        <th>Asr</th>
                        <th>Maghrib</th>
                        <th>Isha</th>
                    </tr>
                </thead>
                <tbody>
        `;

       data.data.forEach((day) => {
            tableHTML += `
                <tr>
                    <td>${day.date.readable}</td>
                    <td>${day.timings.Sunrise.split(' ')[0]}</td>
                    <td>${day.timings.Fajr.split(' ')[0]}</td>
                    <td>${day.timings.Dhuhr.split(' ')[0]}</td>
                    <td>${day.timings.Asr.split(' ')[0]}</td>
                    <td>${day.timings.Maghrib.split(' ')[0]}</td>
                    <td>${day.timings.Isha.split(' ')[0]}</td>
                </tr>
            `;
        });

        tableHTML += `</tbody></table>`;
        displayArea.innerHTML = tableHTML;

    } catch (error) {
        console.error("Oops:", error);
        document.getElementById('prayer-results').innerHTML = "Location or Date not found.";
    }
}

getPrayerTimes();