const detailsUrl =
  "https://restcountries.com/v3.1/alpha/BEL?fields=name,flags,population,region,subregion,capital,tld,currencies,languages,borders";

async function getCountries() {
  try {
    const res = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital,subregion,cca3"
    );

    if (!res.ok) {
      throw new Error("something went wrong");
    }
    const data = await res.json();

    return data;
  } catch (error) {
    console.log(error);
  }
}

let filteredCountries = [];
let countries = [];

async function displayCountries() {
  countries = await getCountries();
  countriesToDisplay(countries);
}

displayCountries();

document.querySelector(".countries").addEventListener("click", (e) => {
  let country = e.target.closest(".country");
  let countryId = country.id;
  console.log(countryId);

  window.location.href = `details.html?id=${countryId}`;
  document.querySelector("#search").value = "";
});

document.querySelector("form").addEventListener("input", (e) => {
  e.preventDefault();

  let input = document.querySelector("#search").value.toLowerCase();

  filteredCountries = countries.filter((c) => {
    return c.name.common.toLowerCase().includes(input);
  });

  countriesToDisplay(filteredCountries);
});

function countriesToDisplay(data) {
  let finalString = ``;

  data.forEach((country) => {
    const template = `
    
        <div class="country" id="${country.cca3}" >
          <img src="${country.flags.svg}" alt="flag" />
          <div class="card-info">
            <h2>${country.name.common}</h2>
            <p>Population: <span> ${country.population}</span></p>
            <p>Region: <span>${country.region}</span></p>
            <p>Capital: <span> ${country.capital}</span></p>
          </div>
        </div>

    
    `;

    finalString += template;
  });

  document.querySelector(".countries").innerHTML = finalString;
}
//თემის კოდი
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.firstElementChild.classList.toggle("hidden");
  themeToggle.lastElementChild.classList.toggle("hidden");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("isDark", true);
    themeToggle.firstElementChild.classList.add("hidden");
    themeToggle.lastElementChild.classList.remove("hidden");
  } else {
    localStorage.setItem("isDark", false);
    themeToggle.firstElementChild.classList.remove("hidden");
    themeToggle.lastElementChild.classList.add("hidden");
  }
});

let isdarktheme = localStorage.getItem("isDark");
// console.log(isdarktheme);

if (isdarktheme === "true") {
  document.body.classList.add("dark");
  themeToggle.firstElementChild.classList.add("hidden");
  themeToggle.lastElementChild.classList.remove("hidden");
} else if (isdarktheme === "flase") {
  document.body.classList.remove("dark");
  themeToggle.firstElementChild.classList.remove("hidden");
  themeToggle.lastElementChild.classList.add("hidden");
}
//filter by region logic

// Select the <select> element
let select = document.querySelector("#searchcontinent");

// Listen for changes
select.addEventListener("change", function () {
  console.log(this.value); // logs the selected option's value

  filteredCountries = countries.filter((countries) => {
    if (this.value === "all") {
      return countries;
    }

    return countries.region.toLowerCase() === this.value;
  });

  countriesToDisplay(filteredCountries);
});

// window.addEventListener("pageshow", (event) => {
//   if (event.persisted) {
//     applyTheme();
//   }
// });