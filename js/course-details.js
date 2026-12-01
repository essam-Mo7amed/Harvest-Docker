(() => {
  const escapeHTML = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.querySelector('[data-course-details]');
    if (!page || !window.HarvestCourses) return;
    const params = new URLSearchParams(location.search);
    const course = window.HarvestCourses.get(params.get('id'));
    document.title = `${course.title} | Harvest`;
    document.getElementById('detailCategory').textContent = course.categoryLabel;
    document.getElementById('detailTitle').textContent = course.title;
    document.getElementById('detailDescription').textContent = course.description;
    document.getElementById('detailRating').textContent = course.rating.toFixed(1);
    document.getElementById('detailStudents').textContent = `${course.students.toLocaleString()} learners`;
    document.getElementById('detailInstructor').textContent = `Taught by ${course.instructor}`;
    document.getElementById('detailImage').src = course.image;
    document.getElementById('detailImage').alt = course.alt;
    document.getElementById('enrollImage').src = course.image;
    document.getElementById('enrollImage').alt = course.alt;
    document.getElementById('detailLongDescription').textContent = `${course.description} Work through a structured series of clear lessons and practical exercises designed to help you apply each idea. Learn at your own pace, revisit the material whenever you need it, and finish with skills you can put to work.`;
    document.getElementById('detailPrice').textContent = `$${course.price.toFixed(2)}`;
    document.getElementById('detailDuration').textContent = `${course.duration} of on-demand learning`;
    document.getElementById('detailLevel').textContent = course.levelLabel;
    document.getElementById('instructorName').textContent = course.instructor;
    document.getElementById('instructorBio').textContent = `Experienced ${course.categoryLabel.toLowerCase()} practitioner sharing practical, real-world skills.`;
    document.getElementById('detailOutcomes').innerHTML = [
      `Understand the core principles of ${course.categoryLabel.toLowerCase()}.`,
      'Apply new skills in practical, guided exercises.',
      'Build a project that demonstrates what you have learned.',
      'Develop a repeatable workflow to continue your progress.'
    ].map((text) => `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i>${escapeHTML(text)}</li>`).join('');
    document.getElementById('detailRequirements').innerHTML = [course.level === 'beginner' ? 'No prior experience is required to get started.' : 'Basic familiarity with the subject is recommended.', 'A computer and a willingness to practice.'].map((text) => `<li>${escapeHTML(text)}</li>`).join('');
    const modules = [
      ['Getting started', ['Course overview and learning plan', 'Set up your workspace', 'Core concepts and vocabulary']],
      ['Build your foundation', ['Essential techniques and tools', 'Guided practice exercise', 'Review and knowledge check']],
      ['Put it into practice', ['Plan your practical project', 'Build and refine your work', 'Share your finished project']]
    ];
    document.getElementById('courseCurriculum').innerHTML = modules.map(([title, lessons], index) => `<details ${index === 0 ? 'open' : ''}><summary>${escapeHTML(title)} <span>${lessons.length} lessons</span></summary><div class="lesson-list">${lessons.map((lesson, lessonIndex) => `<div class="lesson-row"><span><i class="fa-regular fa-circle-play" aria-hidden="true"></i> ${escapeHTML(lesson)}</span><span>${5 + lessonIndex * 3} min</span></div>`).join('')}</div></details>`).join('');
    const enroll = document.getElementById('enrollButton');
    enroll.dataset.addCart = course.id;
    const wish = document.getElementById('detailWishlist');
    wish.dataset.wishlist = course.id;
    const saved = window.HarvestCart?.isSaved(course.id);
    wish.setAttribute('aria-pressed', String(Boolean(saved)));
    wish.innerHTML = `<i class="${saved ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i> ${saved ? 'Saved to wishlist' : 'Save to wishlist'}`;
  });
})();
