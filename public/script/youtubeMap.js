// https://polygon.clearsky.vision/editor


document.addEventListener("DOMContentLoaded", () => {
	clearAssociatedVideos();
});

// Make the map
const map = new maplibregl.Map({

	// The div (#map)
	container: "map",

	style: "https://tiles.openfreemap.org/styles/positron",

	// Auckland CBD
	center: [174.7677, -36.8505],
	zoom: 13
});

map.on("load", () => {

	// Get rid of the 3d stuff
	map.dragRotate.disable();
	map.touchZoomRotate.disableRotation();
	map.keyboard.disableRotation();

	// Maps
	map.addSource("buildings", {
		type: "geojson",
		data: "/geodata/videos.geojson"
	});

	// "Theme" stuff
	map.addLayer({
		id: "building-fill",
		type: "fill",
		source: "buildings",
		paint: {
			"fill-color": "#bf34bf",
			"fill-opacity": 0.45
		}
	});
	map.addLayer({
		id: "building-outline",
		type: "line",
		source: "buildings",
		paint: {
			"line-color": "#ff00ff",
			"line-width": 3
		}
	});

	// Check for if we click on the map
	map.on("click", (e) => {

		// Get what's clicked on
		const features = map.queryRenderedFeatures(e.point, {
			layers: ["building-fill", "building-outline"]
		});

		// Display videos of those clicked on
		if (features.length > 0) displayAssociatedVideos(features[0]);
		else clearAssociatedVideos();

	});

	// Little click mouse pointer hover thingy
	map.on("mouseenter", "building-fill", () => map.getCanvas().style.cursor = "pointer");
	map.on("mouseleave", "building-fill", () => map.getCanvas().style.cursor = "");
	map.on("mouseenter", "building-outline", () => map.getCanvas().style.cursor = "pointer");
	map.on("mouseleave", "building-outline", () => map.getCanvas().style.cursor = "");
});

function clearAssociatedVideos() {
	
	// Show the prompting text
	document.querySelector(".no-location").style.display = "block";
	document.querySelector(".location-info").style.display = "none";

	// Remove all the videos
	document.querySelector(".associated-videos").innerHTML = "";
}

async function displayAssociatedVideos(feature) {

	// Get rid of the old stuff first
	clearAssociatedVideos();

	// Get the building we've clicked on
	const building = feature.properties;

	// Show the location text
	document.querySelector(".no-location").style.display = "none";
	document.querySelector(".location-info").style.display = "block";
	document.querySelector("span#location").innerHTML = (building.the ? "The " : "") + building.label;

	// Get where the videos go
	const videosDiv = document.querySelector(".associated-videos");

	// Extract all the video ids
	const videoUrls = JSON.parse(building.videos);
	videoUrls.forEach(async videoUrl => {

		// Get the YouTube data
		const videoData = await getYoutubeVideoData(videoUrl);

		// Make the video thingy
		videosDiv.innerHTML += `<a href="${videoUrl}" target="_blank" title="${videoData.title}"><img src="${videoData.thumbnail_url}"/></a>`;
	});
}

async function getYoutubeVideoData(url) {

	// Get the data
	const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
    const response = await fetch(endpoint);

	// Check for if there's data
	if (!response.ok) return null;

	// Get the data
    const data = await response.json();

	// replace the thumbnail with the actual one
	data["thumbnail_url"] = data["thumbnail_url"].replace("hqdefault.jpg", "mqdefault.jpg");

	return data;
}