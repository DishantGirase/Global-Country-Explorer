const searchInputElement = document.querySelector("#search-input");
const countryShowingContainer = document.querySelector(
  "#Countris-showing-container",
);
const selectedRegion = document.querySelector("#continent-select");
let allCountriesData = [];

// FIXED: Cleaned up the change event listener
selectedRegion.addEventListener("change", (event) => {
  const region = event.target.value.toLowerCase();

  // 1. Handle the "all" exception explicitly
  if (region === "all" || region === "") {
    displayAllContries(allCountriesData);
    return;
  }

  // 2. Filter the countries by region dynamically
  const filteredCountriesByRegion = allCountriesData.filter((country) => {
    return country.region.toLowerCase().includes(region);
  });

  displayAllContries(filteredCountriesByRegion);
});

searchInputElement.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const searchString = searchInputElement.value.trim().toLowerCase();
    if (searchString === "") {
      displayAllContries();
      return;
    }
    const filteredCountries = allCountriesData.filter((country) => {
      return country.name.common.toLowerCase().includes(searchString);
    });

    displayAllContries(filteredCountries);
  }
});

async function fetchCountries() {
  try {
    countryShowingContainer.innerText = "Loading global country data...";

    const targetUrl =
      "https://restcountries.com/v3.1/all?fields=name,flags,region,capital,population";
    const response = await fetch(targetUrl);

    if (!response.ok) {
      throw new Error(`Server responded with status: ${response.status}`);
    }

    allCountriesData = await response.json();
    displayAllContries();
  } catch (error) {
    countryShowingContainer.innerText =
      "Error loading country profiles. Please check your connection.";
    console.error("Caught error logic:", error);
  }
}

function displayAllContries(countriesArray = allCountriesData) {
  countryShowingContainer.innerHTML = "";
  let htmlBuffer = "";

  countriesArray.forEach((country) => {
    const capitalCity =
      country.capital && country.capital.length > 0
        ? country.capital[0]
        : "N/A";

    htmlBuffer += `
    <div class="card">
      <span>
        <img id="flag" src="${country.flags.svg}" alt="${country.flags.alt || "Country Flag"}">
      </span>
      <h3>${country.name.common}</h3>
      <p><strong>REGION:</strong> ${country.region}</p>
      <p><strong>CAPITAL:</strong> ${capitalCity}</p>
      <p><strong>POPULATION:</strong> ${country.population.toLocaleString()}</p>
    </div>`;
  });

  countryShowingContainer.innerHTML = htmlBuffer;
}

fetchCountries();
