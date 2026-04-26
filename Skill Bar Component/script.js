// Skills data storage
let skills = JSON.parse(localStorage.getItem('skills')) || [];

const addSkillForm = document.getElementById('add-skill-form');
const skillsContainer = document.getElementById('skills-container');
const filterCategory = document.getElementById('filter-category');
const sortBy = document.getElementById('sort-by');
const clearAllBtn = document.getElementById('clear-all');
const totalSkillsSpan = document.getElementById('total-skills');
const avgProficiencySpan = document.getElementById('avg-proficiency');

// Function to create skill item element
function createSkillItem(skill, index) {
  const clampedProficiency = Math.min(100, Math.max(0, skill.proficiency));

  // Create main container
  const skillItem = document.createElement('div');
  skillItem.className = 'skill-item';
  skillItem.dataset.index = index;

  // Skill icon
  const skillIcon = document.createElement('div');
  skillIcon.className = 'skill-icon';
  skillIcon.textContent = '📄'; // File icon

  // Skill details
  const skillDetails = document.createElement('div');
  skillDetails.className = 'skill-details';

  const nameDiv = document.createElement('div');
  nameDiv.className = 'skill-name';
  nameDiv.textContent = skill.name;

  const miniBar = document.createElement('div');
  miniBar.className = 'skill-bar-mini';

  const miniFill = document.createElement('div');
  miniFill.className = 'skill-bar-fill-mini';
  miniFill.style.width = clampedProficiency + '%';

  miniBar.appendChild(miniFill);

  skillDetails.appendChild(nameDiv);
  skillDetails.appendChild(miniBar);

  // Percentage
  const percentageDiv = document.createElement('div');
  percentageDiv.className = 'skill-percentage';
  percentageDiv.textContent = clampedProficiency + '%';

  // Controls
  const controlsDiv = document.createElement('div');
  controlsDiv.className = 'skill-controls';

  const editBtn = document.createElement('button');
  editBtn.className = 'edit-btn';
  editBtn.textContent = 'Edit';
  editBtn.onclick = () => editSkill(index);

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Delete';
  deleteBtn.onclick = () => deleteSkill(index);

  controlsDiv.appendChild(editBtn);
  controlsDiv.appendChild(deleteBtn);

  // Full bar (hidden by default)
  const fullBar = document.createElement('div');
  fullBar.className = 'skill-bar-full';

  const fullInfo = document.createElement('div');
  fullInfo.className = 'skill-info';

  const fullPercentage = document.createElement('span');
  fullPercentage.className = 'skill-percentage';
  fullPercentage.textContent = clampedProficiency + '%';

  fullInfo.appendChild(fullPercentage);

  const fullBarContainer = document.createElement('div');
  fullBarContainer.className = 'skill-bar-container';

  const fullFill = document.createElement('div');
  fullFill.className = 'skill-bar-fill';
  fullFill.style.width = clampedProficiency + '%';

  fullBarContainer.appendChild(fullFill);

  fullBar.appendChild(fullInfo);
  fullBar.appendChild(fullBarContainer);

  // Toggle full bar on click
  skillItem.addEventListener('click', (e) => {
    if (!e.target.closest('.skill-controls')) {
      fullBar.classList.toggle('open');
    }
  });

  // Append all
  skillItem.appendChild(skillIcon);
  skillItem.appendChild(skillDetails);
  skillItem.appendChild(percentageDiv);
  skillItem.appendChild(controlsDiv);
  skillItem.appendChild(fullBar);

  return skillItem;
}

// Function to render skills in folder structure
function renderSkills() {
  skillsContainer.innerHTML = '';

  const categories = ['Technical', 'Soft Skills', 'Languages', 'Tools', 'Other'];
  const skillsByCategory = {};

  categories.forEach(cat => {
    skillsByCategory[cat] = skills.filter(skill => skill.category === cat);
  });

  let filteredSkills = skills;

  // Filter by category
  const selectedCategory = filterCategory.value;
  if (selectedCategory !== 'all') {
    filteredSkills = filteredSkills.filter(skill => skill.category === selectedCategory);
    categories.forEach(cat => {
      if (cat !== selectedCategory) skillsByCategory[cat] = [];
      else skillsByCategory[cat] = filteredSkills.filter(skill => skill.category === cat);
    });
  } else {
    categories.forEach(cat => {
      skillsByCategory[cat] = skills.filter(skill => skill.category === cat);
    });
  }

  // Sort each category
  const sortOption = sortBy.value;
  categories.forEach(cat => {
    if (sortOption === 'name') {
      skillsByCategory[cat].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === 'proficiency') {
      skillsByCategory[cat].sort((a, b) => b.proficiency - a.proficiency);
    }
  });

  categories.forEach(cat => {
    if (selectedCategory === 'all' || selectedCategory === cat) {
      const folder = document.createElement('div');
      folder.className = 'folder';

      const folderHeader = document.createElement('div');
      folderHeader.className = 'folder-header';

      const folderIcon = document.createElement('div');
      folderIcon.className = 'folder-icon';
      folderIcon.textContent = skillsByCategory[cat].length > 0 ? '📁' : '📂'; // Open or closed folder

      const folderName = document.createElement('div');
      folderName.className = 'folder-name';
      folderName.textContent = cat;

      const folderCount = document.createElement('div');
      folderCount.className = 'folder-count';
      folderCount.textContent = `${skillsByCategory[cat].length} skills`;

      folderHeader.appendChild(folderIcon);
      folderHeader.appendChild(folderName);
      folderHeader.appendChild(folderCount);

      const folderContent = document.createElement('div');
      folderContent.className = 'folder-content';

      skillsByCategory[cat].forEach(skill => {
        const skillItem = createSkillItem(skill, skills.indexOf(skill));
        folderContent.appendChild(skillItem);
      });

      folderHeader.addEventListener('click', () => {
        folderContent.classList.toggle('open');
        folderIcon.textContent = folderContent.classList.contains('open') ? '📂' : '📁';
      });

      folder.appendChild(folderHeader);
      folder.appendChild(folderContent);

      skillsContainer.appendChild(folder);
    }
  });

  updateStats();
}

// Function to add skill
function addSkill(event) {
  event.preventDefault();

  const name = document.getElementById('skill-name').value.trim();
  const category = document.getElementById('skill-category').value;
  const proficiency = parseInt(document.getElementById('skill-proficiency').value);

  if (name && proficiency >= 0 && proficiency <= 100) {
    skills.push({ name, category, proficiency });
    saveSkills();
    renderSkills();
    addSkillForm.reset();
  } else {
    alert('Please enter valid skill name and proficiency (0-100).');
  }
}

// Function to edit skill
function editSkill(index) {
  const skill = skills[index];
  document.getElementById('skill-name').value = skill.name;
  document.getElementById('skill-category').value = skill.category;
  document.getElementById('skill-proficiency').value = skill.proficiency;

  skills.splice(index, 1);
  saveSkills();
  renderSkills();
}

// Function to delete skill
function deleteSkill(index) {
  if (confirm('Are you sure you want to delete this skill?')) {
    skills.splice(index, 1);
    saveSkills();
    renderSkills();
  }
}

// Function to save skills to localStorage
function saveSkills() {
  localStorage.setItem('skills', JSON.stringify(skills));
}

// Function to update stats
function updateStats() {
  totalSkillsSpan.textContent = skills.length;
  const avg = skills.length > 0 ? Math.round(skills.reduce((sum, skill) => sum + skill.proficiency, 0) / skills.length) : 0;
  avgProficiencySpan.textContent = avg;
}

// Function to clear all skills
function clearAllSkills() {
  if (confirm('Are you sure you want to clear all skills?')) {
    skills = [];
    saveSkills();
    renderSkills();
  }
}

// Event listeners
addSkillForm.addEventListener('submit', addSkill);
filterCategory.addEventListener('change', renderSkills);
sortBy.addEventListener('change', renderSkills);
clearAllBtn.addEventListener('click', clearAllSkills);

// Initial render
renderSkills();