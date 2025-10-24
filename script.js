const accessKey = "H1IjpWkJB2AJ-ukeykE526w0c7hZrznxU-GlITIL0xc";

const searchInput = document.getElementById("search-input");
const xhrBtn = document.getElementById("xhr-btn");
const fetchBtn = document.getElementById("fetch-btn");
const asyncBtn = document.getElementById("async-btn");
const results = document.getElementById("results");

function displayImages(data) {
  results.innerHTML = "";
  const images = data.results;
  if (!images || images.length === 0) {
    results.innerHTML = "<p>No images found.</p>";
    return;
  }

  images.forEach(imgData => {
    const img = document.createElement("img");
    img.src = imgData.urls.small;
    img.alt = imgData.alt_description || "Unsplash image";
    results.appendChild(img);
  });
}

function getImagesXHR(query) {
  const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${accessKey}`;
  const xhr = new XMLHttpRequest();
  xhr.open("GET", url);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data);
    } else {
      console.error("XHR error:", xhr.statusText);
    }
  };
  xhr.send();
}

function getImagesFetch(query) {
  const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${accessKey}`;
  fetch(url)
    .then(res => res.json())
    .then(data => displayImages(data))
    .catch(err => console.error("Fetch error:", err));
}

async function getImagesAsync(query) {
  const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${accessKey}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    displayImages(data);
  } catch (err) {
    console.error("Async error:", err);
  }
}

xhrBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) return alert("Enter a search term!");
  getImagesXHR(query);
});

fetchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) return alert("Enter a search term!");
  getImagesFetch(query);
});

asyncBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) return alert("Enter a search term!");
  getImagesAsync(query);
});
