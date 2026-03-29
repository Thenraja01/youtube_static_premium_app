const videoGrid = document.getElementById('video-grid');
const searchInput = document.getElementById('search-input');
const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const mainContent = document.querySelector('.main-content');
const filterChips = document.querySelectorAll('.filter-chip');

function displayVideos(videoList) {
    videoGrid.innerHTML = '';

    if (videoList.length === 0) {
        videoGrid.innerHTML = '<div class="no-results">No videos found. Try a different search!</div>';
        return;
    }

    videoList.forEach(video => {
        const card = document.createElement('div');
        card.classList.add('video-card');

        card.innerHTML = `
            <div class="thumbnail-container">
                <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail">
                <span class="duration">${video.duration}</span>
            </div>
            <div class="video-info">
                <div class="channel-avatar">
                   <img src="${video.channelAvatar}" alt="${video.channelName}">
                </div>
                <div class="details">
                    <h3 title="${video.title}">${video.title}</h3>
                    <p class="channel-name">${video.channelName}</p>
                    <p class="stats">${video.views} • ${video.postedAt}</p>
                </div>
            </div>
        `;
        
        videoGrid.appendChild(card);
    });
}

function toggleSidebar() {
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle('open');
    } else {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
    }
}

function handleSearch() {
    const query = searchInput.value.toLowerCase();
    const filteredVideos = videos.filter(video => 
        video.title.toLowerCase().includes(query) || 
        video.channelName.toLowerCase().includes(query)
    );
    displayVideos(filteredVideos);
}

function handleCategoryFilter(e) {
    const category = e.target.textContent;

    filterChips.forEach(chip => chip.classList.remove('active'));
    e.target.classList.add('active');

    if (category === 'All') {
        displayVideos(videos);
    } else {
        const filtered = videos.filter(v => v.category === category);
        displayVideos(filtered);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    displayVideos(videos);

    menuToggle.addEventListener('click', toggleSidebar);

    searchInput.addEventListener('input', handleSearch);

    filterChips.forEach(chip => {
        chip.addEventListener('click', handleCategoryFilter);
    });

    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });
});
