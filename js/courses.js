(() => {
  const courses = [
    { id: 'web-development', title: 'Complete Web Development', category: 'development', categoryLabel: 'Development', instructor: 'Ahmed Ali', rating: 4.9, students: 2840, price: 49, oldPrice: 79, duration: '18 hours', level: 'beginner', levelLabel: 'Beginner friendly', popularity: 98, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85', alt: 'Laptop displaying a web development workspace', description: 'Build modern websites from the ground up with HTML, CSS, JavaScript, and real projects.' },
    { id: 'ui-ux-design', title: 'UI/UX Design Masterclass', category: 'design', categoryLabel: 'Design', instructor: 'Sara Mohamed', rating: 4.8, students: 1960, price: 39, oldPrice: 59, duration: '14 hours', level: 'beginner', levelLabel: 'Beginner friendly', popularity: 91, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=85', alt: 'Colorful design system and creative tools', description: 'Learn user research, wireframing, prototyping, and visual design for digital products.' },
    { id: 'data-science', title: 'Data Science Fundamentals', category: 'data', categoryLabel: 'Data', instructor: 'Mohamed Hassan', rating: 4.8, students: 1730, price: 59, oldPrice: 89, duration: '21 hours', level: 'intermediate', levelLabel: 'Intermediate', popularity: 88, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85', alt: 'Analytics dashboard with colorful data visualizations', description: 'Build confidence with data cleaning, exploration, visualization, and analytical thinking.' },
    { id: 'digital-marketing', title: 'Digital Marketing Strategy', category: 'marketing', categoryLabel: 'Marketing', instructor: 'Nourhan Khaled', rating: 4.7, students: 1480, price: 44, oldPrice: 69, duration: '12 hours', level: 'beginner', levelLabel: 'Beginner friendly', popularity: 84, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85', alt: 'Digital marketing analytics on a laptop screen', description: 'Plan campaigns, understand your audience, and measure digital marketing that works.' },
    { id: 'business-strategy', title: 'Business Strategy Essentials', category: 'business', categoryLabel: 'Business', instructor: 'Laila Mansour', rating: 4.6, students: 990, price: 54, oldPrice: 74, duration: '10 hours', level: 'intermediate', levelLabel: 'Intermediate', popularity: 73, image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85', alt: 'Team planning a business strategy together', description: 'Use practical frameworks to assess opportunities, make decisions, and plan for growth.' },
    { id: 'javascript-projects', title: 'JavaScript Projects Lab', category: 'development', categoryLabel: 'Development', instructor: 'Ahmed Ali', rating: 4.9, students: 1210, price: 35, oldPrice: 49, duration: '16 hours', level: 'intermediate', levelLabel: 'Intermediate', popularity: 79, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85', alt: 'Learner practicing JavaScript on a laptop', description: 'Strengthen your JavaScript skills by building interactive, useful projects from scratch.' },
    { id: 'product-management', title: 'Product Management in Practice', category: 'business', categoryLabel: 'Business', instructor: 'Omar Farouk', rating: 4.7, students: 840, price: 49, oldPrice: 65, duration: '11 hours', level: 'advanced', levelLabel: 'Advanced', popularity: 67, image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85', alt: 'Product team collaborating around a table', description: 'Connect customer needs, product vision, and delivery with a practical product toolkit.' },
    { id: 'career-communication', title: 'Communication for Career Growth', category: 'career', categoryLabel: 'Career growth', instructor: 'Maya Ibrahim', rating: 4.8, students: 1120, price: 29, oldPrice: 45, duration: '7 hours', level: 'beginner', levelLabel: 'Beginner friendly', popularity: 76, image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85', alt: 'Colleagues working together in a bright meeting room', description: 'Practice clear communication, confident presentations, and collaborative workplace skills.' },
    { id: 'data-visualization', title: 'Data Visualization with Purpose', category: 'data', categoryLabel: 'Data', instructor: 'Mohamed Hassan', rating: 4.6, students: 760, price: 42, oldPrice: 60, duration: '9 hours', level: 'intermediate', levelLabel: 'Intermediate', popularity: 63, image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=900&q=85', alt: 'Colorful charts on a data visualization dashboard', description: 'Choose the right visual, make a clear data story, and communicate insights with impact.' }
  ];
  const escapeHTML = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const cardMarkup = (course) => {
    const saved = window.HarvestCart?.isSaved(course.id) || false;
    return `<article class="course-card" data-course-id="${escapeHTML(course.id)}"><div class="course-card-image"><img src="${escapeHTML(course.image)}" alt="${escapeHTML(course.alt)}" loading="lazy"><span class="course-badge">${escapeHTML(course.categoryLabel)}</span><button class="wishlist-button${saved ? ' is-saved' : ''}" type="button" data-wishlist="${escapeHTML(course.id)}" aria-label="${saved ? 'Remove from' : 'Add to'} wishlist: ${escapeHTML(course.title)}" aria-pressed="${saved}"><i class="${saved ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i></button></div><div class="course-card-body"><div class="course-meta"><span>${escapeHTML(course.levelLabel)}</span><span class="course-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${course.rating.toFixed(1)} <span style="color:var(--muted);font-weight:500">(${course.students.toLocaleString()})</span></span></div><h3><a href="course-details.html?id=${encodeURIComponent(course.id)}">${escapeHTML(course.title)}</a></h3><p class="course-instructor">By ${escapeHTML(course.instructor)} · ${escapeHTML(course.duration)}</p><div class="course-card-footer"><span class="course-price">$${course.price.toFixed(2)} <del>$${course.oldPrice.toFixed(2)}</del></span><div class="card-actions"><a class="btn btn-quiet" href="course-details.html?id=${encodeURIComponent(course.id)}" aria-label="View ${escapeHTML(course.title)} details">Details</a><button class="btn btn-primary" type="button" data-add-cart="${escapeHTML(course.id)}" aria-label="Add ${escapeHTML(course.title)} to cart"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div></div></div></article>`;
  };
  const renderGrid = (grid, list) => {
    if (!grid) return;
    const limit = Number(grid.dataset.limit) || list.length;
    grid.innerHTML = list.slice(0, limit).map(cardMarkup).join('') || '<div class="empty-state"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><strong>No courses match those filters.</strong><p>Try a different search or category.</p></div>';
  };
  window.HarvestCourses = { all: courses, get: (id) => courses.find((course) => course.id === id) || courses[0], cardMarkup };

  document.addEventListener('DOMContentLoaded', () => {
    window.HarvestCart?.migrateLegacyData(courses);
    document.querySelectorAll('[data-course-grid="featured"]').forEach((grid) => renderGrid(grid, [...courses].sort((a, b) => b.popularity - a.popularity)));
    const relatedGrid = document.querySelector('[data-course-grid="related"]');
    if (relatedGrid) {
      const currentId = new URLSearchParams(location.search).get('id') || courses[0].id;
      renderGrid(relatedGrid, courses.filter((course) => course.id !== currentId).sort((a, b) => b.popularity - a.popularity));
    }
    const grid = document.getElementById('courseGrid');
    if (!grid) return;
    const search = document.getElementById('courseSearch');
    const sort = document.getElementById('courseSort');
    const count = document.getElementById('courseResultCount');
    const params = new URLSearchParams(location.search);
    if (params.has('q')) search.value = params.get('q');
    const categoryParam = params.get('category');
    if (categoryParam && document.querySelector(`input[name="category"][value="${CSS.escape(categoryParam)}"]`)) {
      document.querySelector(`input[name="category"][value="${CSS.escape(categoryParam)}"]`).checked = true;
    }
    const update = () => {
      const term = search.value.trim().toLowerCase();
      const category = document.querySelector('input[name="category"]:checked')?.value || 'all';
      const level = document.querySelector('input[name="level"]:checked')?.value || 'all';
      let visible = courses.filter((course) => (category === 'all' || course.category === category) && (level === 'all' || course.level === level) && `${course.title} ${course.instructor} ${course.description} ${course.categoryLabel}`.toLowerCase().includes(term));
      const sorting = { popular: (a, b) => b.popularity - a.popularity, rating: (a, b) => b.rating - a.rating, 'price-low': (a, b) => a.price - b.price, 'price-high': (a, b) => b.price - a.price, title: (a, b) => a.title.localeCompare(b.title) };
      visible.sort(sorting[sort.value] || sorting.popular);
      count.textContent = String(visible.length);
      renderGrid(grid, visible);
    };
    document.getElementById('courseSearchForm')?.addEventListener('submit', (event) => { event.preventDefault(); update(); });
    search.addEventListener('input', update);
    sort.addEventListener('change', update);
    document.querySelectorAll('input[name="category"], input[name="level"]').forEach((input) => input.addEventListener('change', update));
    update();
  });

  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add-cart]');
    if (addButton) {
      const course = courses.find((item) => item.id === addButton.dataset.addCart);
      if (!course) return;
      const added = window.HarvestCart?.add(course);
      window.Harvest?.toast(added ? `${course.title} added to your cart.` : 'This course is already in your cart.');
    }
    const wishlistButton = event.target.closest('[data-wishlist]');
    if (wishlistButton) {
      const saved = window.HarvestCart?.toggleWishlist(wishlistButton.dataset.wishlist);
      const course = courses.find((item) => item.id === wishlistButton.dataset.wishlist);
      if (wishlistButton.id === 'detailWishlist') {
        wishlistButton.innerHTML = `<i class="${saved ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i> ${saved ? 'Saved to wishlist' : 'Save to wishlist'}`;
      }
      window.Harvest?.toast(saved ? `${course?.title || 'Course'} saved to your wishlist.` : 'Removed from your wishlist.');
    }
  });
})();
