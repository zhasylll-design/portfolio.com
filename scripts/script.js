const title_start = document.getElementById("changing_title_start");
const title_end = document.getElementById("changing_title_end");

const title_variety = [
    {
        name: "Your work deserves", 
        addition: ["the spotlight", "to be discovered", "a big audience", "recognition", "to stand out", "a place to shine"]
    },
    {
        name: "Make your",
        addition: ["work unforgettable", "ideas visible", "talent shine", "projects count", "next move happen", "creativity stand out"]
    },
    {
        name: "A portfolio that",
        addition: ["opens doors", "tells your story", "gets you noticed", "feels like you", "speaks for itself"]
    },
    {
        name: "Show the world",
        addition: ["what you create", "what you're capable of", "your next big idea", "what makes you different", "what you've been building"] 
    }
];

function randomizer(range) {
    return Math.floor(Math.random() * range);
}

function header() {
    index_start = randomizer(4);
    index_end = 0
    title_start.textContent = title_variety[index_start].name;

    title_end.textContent = title_variety[index_start].addition[index_end] + '.';

    index_end += 1;

    setInterval(() => {
        title_end.classList.add("slide-out");

        setTimeout(() => {
            index_end = (index_end + 1) % (title_variety[index_start].addition.length);

            title_end.textContent = title_variety[index_start].addition[index_end] + '.';

            title_end.classList.remove("slide-out");
            title_end.classList.add("slide-in");

            setTimeout(() => {
                title_end.classList.remove("slide-in");
            }, 400);

        }, 400);

    }, 3000);
}

header();
