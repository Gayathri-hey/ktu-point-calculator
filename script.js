// Data storage
let activities = [];

// Load data on page load
document.addEventListener('DOMContentLoaded', function() {
    loadActivities();
    updateProgress();
});

// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => button.classList.remove('active'));
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Update form visibility based on activity selection
function updateGroup1Form() {
    const activity = document.getElementById('group1Activity').value;
    const levelGroup = document.getElementById('eventLevelGroup');
    
    const needsLevel = ['sports_participation', 'sports_winner_single', 'sports_winner_group'];
    
    if (needsLevel.includes(activity)) {
        levelGroup.style.display = 'block';
    } else {
        levelGroup.style.display = 'none';
    }
}

function updateGroup2Form() {
    const activity = document.getElementById('group2Activity').value;
    const levelGroup = document.getElementById('eventLevelGroup2');
    const certGroup = document.getElementById('certificationScoreGroup');
    const certSelect = document.getElementById('certificationScore');
    
    // Reset
    levelGroup.style.display = 'none';
    certGroup.style.display = 'none';
    
    // Check if level is needed
    const needsLevel = ['techfest_participation', 'techfest_winner', 'tech_competition_participation', 
                        'tech_competition_winner', 'paper_presentation_ktu', 'paper_presentation_ktu_winner',
                        'paper_presentation_top100', 'paper_presentation_top100_winner'];
    
    if (needsLevel.includes(activity)) {
        levelGroup.style.display = 'block';
    }
    
    // Check if certification score is needed
    if (activity === 'english_proficiency') {
        certGroup.style.display = 'block';
        certSelect.innerHTML = `
            <option value="">Select score range...</option>
            <option value="toefl_105">TOEFL ≥ 105 (30 pts)</option>
            <option value="toefl_95">TOEFL 95-104 (25 pts)</option>
            <option value="toefl_80">TOEFL 80-94 (20 pts)</option>
            <option value="ielts_7.5">IELTS ≥ 7.5 (30 pts)</option>
            <option value="ielts_7.0">IELTS 7.0 (25 pts)</option>
            <option value="ielts_6.5">IELTS 6.5 (20 pts)</option>
            <option value="pte_76">PTE ≥ 76 (30 pts)</option>
            <option value="pte_65">PTE 65-75 (25 pts)</option>
            <option value="pte_58">PTE 58-64 (20 pts)</option>
            <option value="bec_higher">BEC Higher (25 pts)</option>
            <option value="bec_vantage">BEC Vantage (20 pts)</option>
            <option value="bec_preliminary">BEC Preliminary (15 pts)</option>
        `;
    } else if (activity === 'aptitude_certification') {
        certGroup.style.display = 'block';
        certSelect.innerHTML = `
            <option value="">Select score range...</option>
            <option value="gre_320">GRE ≥ 320 (30 pts)</option>
            <option value="gre_310">GRE 310-319 (25 pts)</option>
            <option value="gre_300">GRE 300-309 (20 pts)</option>
            <option value="gate_5000">GATE AIR ≤ 5000 (30 pts)</option>
            <option value="gate_15000">GATE AIR 5001-15000 (25 pts)</option>
            <option value="gate_qualified">GATE Qualified (20 pts)</option>
            <option value="cat_95">CAT ≥ 95 percentile (30 pts)</option>
            <option value="cat_90">CAT 90-94 percentile (25 pts)</option>
            <option value="cat_85">CAT 85-89 percentile (20 pts)</option>
            <option value="gmat_700">GMAT ≥ 700 (30 pts)</option>
            <option value="gmat_650">GMAT 650-699 (25 pts)</option>
            <option value="gmat_600">GMAT 600-649 (20 pts)</option>
        `;
    }
}

function updateGroup3Form() {
    const activity = document.getElementById('group3Activity').value;
    const prizeGroup = document.getElementById('prizePositionGroup');
    const pubGroup = document.getElementById('publicationTypeGroup');
    
    // Reset
    prizeGroup.style.display = 'none';
    pubGroup.style.display = 'none';
    
    // Check if prize position needed
    const needsPrize = ['yip_winner', 'stride_winner', 'national_hackathon', 'international_hackathon'];
    
    if (needsPrize.includes(activity)) {
        prizeGroup.style.display = 'block';
    }
    
    // Check if publication type needed
    if (activity === 'research_publication') {
        pubGroup.style.display = 'block';
    }
}

// Calculate points for Group I
function calculateGroup1Points(activity, level) {
    const points = {
        'sports_participation': { college: 1, zonal: 5, state: 10, national: 20, international: 40 },
        'sports_winner_single': { college: 5, zonal: 10, state: 20, national: 40, international: 40 },
        'sports_winner_group': { college: 3, zonal: 5, state: 15, national: 30, international: 40 },
        'magazine': 5,
        'license': 5,
        'community_service_2days': 5,
        'community_service_week': 10,
        'blood_donation': 5,
        'thrive': 10,
        'tree_planting': 5,
        'nss_volunteer': 30,
        'nss_camp': 20,
        'nss_state_winner': 15,
        'nss_special_service': 15,
        'nss_state_awards': 15,
        'nss_national_awards': 25,
        'nss_approved_camps': 15,
        'nss_volunteer_service': 15,
        'republic_day_camp': 25,
        'ncc_b_certificate': 20,
        'ncc_c_certificate': 30,
        'ncc_one_year': 10,
        'first_aid': 5,
        'swimming': 5
    };
    
    if (typeof points[activity] === 'object') {
        return points[activity][level] || 0;
    }
    return points[activity] || 0;
}

// Calculate points for Group II
function calculateGroup2Points(activity, level, certificationScore) {
    const points = {
        'techfest_participation': { college: 2, zonal: 5, state: 10, national: 20, international: 30 },
        'techfest_winner': { college: 5, zonal: 10, state: 20, national: 40, international: 40 },
        'tech_competition_participation': { college: 2, zonal: 5, state: 10, national: 15, international: 20 },
        'tech_competition_winner': { college: 3, zonal: 7, state: 15, national: 25, international: 35 },
        'conference': 5,
        'poster_presentation': 5,
        'paper_presentation_ktu': { college: 5, zonal: 5, state: 5, national: 5, international: 5 },
        'paper_presentation_ktu_winner': { college: 10, zonal: 10, state: 10, national: 10, international: 10 },
        'paper_presentation_top100': { college: 10, zonal: 10, state: 10, national: 10, international: 10 },
        'paper_presentation_top100_winner': { college: 20, zonal: 20, state: 20, national: 20, international: 20 },
        'professional_society_member': 15,
        'college_union_member': 30,
        'dept_student_assoc': 10,
        'class_representative': 10,
        'industrial_visit_coordinator': 5,
        'placement_cell': 10,
        'iedc_cell': 10,
        'yip_young_innovators': 10,
        'stride_program': 20,
        'magazine_editorial': 10,
        'hobby_club': 10,
        'foss_activities': 20,
        'short_term_internship': 10
    };
    
    // Handle certification scores
    const certScores = {
        'toefl_105': 30, 'toefl_95': 25, 'toefl_80': 20,
        'ielts_7.5': 30, 'ielts_7.0': 25, 'ielts_6.5': 20,
        'pte_76': 30, 'pte_65': 25, 'pte_58': 20,
        'bec_higher': 25, 'bec_vantage': 20, 'bec_preliminary': 15,
        'gre_320': 30, 'gre_310': 25, 'gre_300': 20,
        'gate_5000': 30, 'gate_15000': 25, 'gate_qualified': 20,
        'cat_95': 30, 'cat_90': 25, 'cat_85': 20,
        'gmat_700': 30, 'gmat_650': 25, 'gmat_600': 20
    };
    
    if (certificationScore && certScores[certificationScore]) {
        return certScores[certificationScore];
    }
    
    if (typeof points[activity] === 'object' && level) {
        return points[activity][level] || 0;
    }
    
    return points[activity] || 0;
}

// Calculate points for Group III
function calculateGroup3Points(activity, prizePosition, publicationType) {
    const points = {
        'industrial_visit_report': 5,
        'best_project': 5,
        'long_term_internship': 15,
        'leap_bootcamp': 30,
        'yip_idea': 5,
        'yip_winner': { '1st': 35, '2nd': 20, '3rd': 20 },
        'stride_idea': 5,
        'stride_winner': { '1st': 35, '2nd': 20, '3rd': 20 },
        'gdc_ai_internship': 35,
        'icfoss_solution': 25,
        'startup': 30,
        'patent_filed': 20,
        'patent_published': 30,
        'patent_granted': 40,
        'patent_licensed': 40,
        'prototype': 40,
        'innovation_adopted': 40,
        'venture_capital': 40,
        'societal_innovation': 40,
        'research_publication': { 'q1q2': 40, 'q3q4': 25 },
        'national_hackathon': { '1st': 40, '2nd': 35, '3rd': 30, 'participation': 0 },
        'international_hackathon': { '1st': 40, '2nd': 35, '3rd': 35, 'participation': 30 },
        'skilling_certificate': 1 // Per hour
    };
    
    if (activity.includes('yip_winner') || activity.includes('stride_winner') || 
        activity.includes('hackathon')) {
        return points[activity][prizePosition] || 0;
    }
    
    if (activity === 'research_publication') {
        return points[activity][publicationType] || 0;
    }
    
    return points[activity] || 0;
}

// Add activity
function addActivity(group) {
    let activity = {}, points = 0;
    
    if (group === 'group1') {
        const activityType = document.getElementById('group1Activity').value;
        const level = document.getElementById('eventLevel').value;
        const date = document.getElementById('group1Date').value;
        const evidence = document.getElementById('group1Evidence').value;
        
        if (!activityType) {
            showAlert('Please select an activity type');
            return;
        }
        
        if (!date) {
            showAlert('Please select a date');
            return;
        }
        
        const levelRequired = ['sports_participation', 'sports_winner_single', 'sports_winner_group'];
        if (levelRequired.includes(activityType) && !level) {
            showAlert('Please select an event level');
            return;
        }
        
        points = calculateGroup1Points(activityType, level);
        activity = {
            id: Date.now(),
            group: 'Group I',
            type: getActivityLabel(activityType),
            level: level || 'N/A',
            points: points,
            date: date,
            evidence: evidence
        };
        
        // Clear form
        document.getElementById('group1Activity').value = '';
        document.getElementById('eventLevel').value = '';
        document.getElementById('group1Date').value = '';
        document.getElementById('group1Evidence').value = '';
        
    } else if (group === 'group2') {
        const activityType = document.getElementById('group2Activity').value;
        const level = document.getElementById('eventLevel2').value;
        const certScore = document.getElementById('certificationScore').value;
        const date = document.getElementById('group2Date').value;
        const evidence = document.getElementById('group2Evidence').value;
        
        if (!activityType) {
            showAlert('Please select an activity type');
            return;
        }
        
        if (!date) {
            showAlert('Please select a date');
            return;
        }
        
        const levelRequired = ['techfest_participation', 'techfest_winner', 'tech_competition_participation',
                              'tech_competition_winner', 'paper_presentation_ktu', 'paper_presentation_ktu_winner',
                              'paper_presentation_top100', 'paper_presentation_top100_winner'];
        if (levelRequired.includes(activityType) && !level) {
            showAlert('Please select an event level');
            return;
        }
        
        const certRequired = ['english_proficiency', 'aptitude_certification'];
        if (certRequired.includes(activityType) && !certScore) {
            showAlert('Please select a score range');
            return;
        }
        
        points = calculateGroup2Points(activityType, level, certScore);
        activity = {
            id: Date.now(),
            group: 'Group II',
            type: getActivityLabel(activityType),
            level: level || certScore || 'N/A',
            points: points,
            date: date,
            evidence: evidence
        };
        
        // Clear form
        document.getElementById('group2Activity').value = '';
        document.getElementById('eventLevel2').value = '';
        document.getElementById('certificationScore').value = '';
        document.getElementById('group2Date').value = '';
        document.getElementById('group2Evidence').value = '';
        
    } else if (group === 'group3') {
        const activityType = document.getElementById('group3Activity').value;
        const prizePos = document.getElementById('prizePosition').value;
        const pubType = document.getElementById('publicationType').value;
        const date = document.getElementById('group3Date').value;
        const evidence = document.getElementById('group3Evidence').value;
        
        if (!activityType) {
            showAlert('Please select an activity type');
            return;
        }
        
        if (!date) {
            showAlert('Please select a date');
            return;
        }
        
        const prizeRequired = ['yip_winner', 'stride_winner', 'national_hackathon', 'international_hackathon'];
        if (prizeRequired.includes(activityType) && !prizePos) {
            showAlert('Please select a prize position');
            return;
        }
        
        if (activityType === 'research_publication' && !pubType) {
            showAlert('Please select a publication type');
            return;
        }
        
        points = calculateGroup3Points(activityType, prizePos, pubType);
        activity = {
            id: Date.now(),
            group: 'Group III',
            type: getActivityLabel(activityType),
            level: prizePos || pubType || 'N/A',
            points: points,
            date: date,
            evidence: evidence
        };
        
        // Clear form
        document.getElementById('group3Activity').value = '';
        document.getElementById('prizePosition').value = '';
        document.getElementById('publicationType').value = '';
        document.getElementById('group3Date').value = '';
        document.getElementById('group3Evidence').value = '';
    }
    
    // Check if activity exceeds group maximum
    const groupActivities = activities.filter(a => a.group === activity.group);
    const groupTotal = groupActivities.reduce((sum, a) => sum + a.points, 0);
    
    if (groupTotal + points > 40) {
        showAlert(`Adding this activity would exceed the maximum of 40 points for ${activity.group}. Current: ${groupTotal}pt, Total would be: ${groupTotal + points}pt`);
        return;
    }
    
    activities.push(activity);
    saveActivities();
    updateProgress();
    displayActivities();
    showSuccess();
}

// Get activity label from value
function getActivityLabel(value) {
    const labels = {
        'sports_participation': 'Sports/Games/Arts - Participation',
        'sports_winner_single': 'Sports/Games/Arts - Winner (Single)',
        'sports_winner_group': 'Sports/Games/Arts - Winner (Group)',
        'magazine': 'Publication in College Magazine',
        'license': 'Four-wheeler License',
        'community_service_2days': 'Community Service (2 Days)',
        'community_service_week': 'Community Service (1 Week)',
        'blood_donation': 'Blood Donation',
        'thrive': 'THRIVE Project',
        'tree_planting': 'Tree Planting',
        'nss_volunteer': 'NSS Volunteer (2 years)',
        'nss_camp': 'NSS Leadership Camp',
        'nss_state_winner': 'NSS State Competition Winner',
        'nss_special_service': 'NSS Special Service Certificate',
        'nss_state_awards': 'State/National Awards',
        'nss_approved_camps': 'Approved National Camps',
        'nss_volunteer_service': 'NSS Volunteer Service (50 hours)',
        'republic_day_camp': 'Republic/Independence Day Camp',
        'ncc_certificate': 'NCC Certificate',
        'first_aid': 'First Aid/CPR Training',
        'swimming': 'Basic Swimming Certificate',
        'techfest_participation': 'Tech-Fest Participation',
        'techfest_winner': 'Tech-Fest Winner',
        'tech_competition_participation': 'Technical Competition - Participation',
        'tech_competition_winner': 'Technical Competition - Winner',
        'conference': 'Conference/Seminar/Workshop',
        'poster_presentation': 'Poster Presentation',
        'paper_presentation_ktu': 'Paper Presentation (KTU)',
        'paper_presentation_ktu_winner': 'Paper Presentation Winner (KTU)',
        'paper_presentation_top100': 'Paper Presentation (Top 100)',
        'paper_presentation_top100_winner': 'Paper Presentation Winner (Top 100)',
        'professional_society_member': 'Professional Society Member',
        'college_union_member': 'College Union Member',
        'dept_student_assoc': 'Department Student Association',
        'class_representative': 'Class Representative',
        'industrial_visit_coordinator': 'Industrial Visit Coordinator',
        'placement_cell': 'Placement Cell Member',
        'iedc_cell': 'IEDC Cell Member',
        'yip_young_innovators': 'Young Innovators Programme',
        'stride_program': 'STRIDE Program',
        'magazine_editorial': 'College Magazine Editorial Board',
        'hobby_club': 'Hobby Club Member',
        'foss_activities': 'FOSS Activities',
        'short_term_internship': 'Short-Term Internship',
        'english_proficiency': 'English Proficiency Certification',
        'aptitude_certification': 'Aptitude Proficiency Certification',
        'industrial_visit_report': 'Industrial Visit Report',
        'best_project': 'Best Mini/Project/Seminar',
        'long_term_internship': 'Long-Term Internship',
        'leap_bootcamp': 'LEAP Bootcamp',
        'yip_idea': 'YIP - Idea Submitted',
        'yip_winner': 'YIP - Winner',
        'stride_idea': 'STRIDE - Idea Submitted',
        'stride_winner': 'STRIDE - Winner',
        'gdc_ai_internship': 'GDC AI Internship',
        'icfoss_solution': 'ICFOSS FOSS Solution',
        'startup': 'Start-up Company',
        'patent_filed': 'Patent - Filed',
        'patent_published': 'Patent - Published',
        'patent_granted': 'Patent - Granted',
        'patent_licensed': 'Patent - Licensed',
        'prototype': 'Prototype Development',
        'innovation_adopted': 'Innovation Adopted by Industry',
        'venture_capital': 'Venture Capital/Angel Funding',
        'societal_innovation': 'Societal Innovation',
        'research_publication': 'Research Publication',
        'national_hackathon': 'National Hackathon',
        'international_hackathon': 'International Hackathon',
        'skilling_certificate': 'Skilling Certificate'
    };
    return labels[value] || value;
}

// Delete activity
function deleteActivity(id) {
    activities = activities.filter(a => a.id !== id);
    saveActivities();
    updateProgress();
    displayActivities();
}

// Display activities
function displayActivities() {
    const list = document.getElementById('activitiesList');
    
    if (activities.length === 0) {
        list.innerHTML = '<div class="empty-message">No activities added yet.</div>';
        return;
    }
    
    let html = '';
    activities.forEach(activity => {
        html += `
            <div class="activity-item">
                <div class="activity-details">
                    <div class="activity-name">${activity.type}</div>
                    <div class="activity-meta">
                        ${activity.group} • Level: ${activity.level} • Date: ${activity.date}
                        ${activity.evidence ? `• Evidence: ${activity.evidence}` : ''}
                    </div>
                </div>
                <div class="activity-points">${activity.points}</div>
                <button class="delete-btn" onclick="deleteActivity(${activity.id})">Delete</button>
            </div>
        `;
    });
    
    list.innerHTML = html;
}

// Update progress
function updateProgress() {
    const group1 = activities.filter(a => a.group === 'Group I').reduce((sum, a) => sum + a.points, 0);
    const group2 = activities.filter(a => a.group === 'Group II').reduce((sum, a) => sum + a.points, 0);
    const group3 = activities.filter(a => a.group === 'Group III').reduce((sum, a) => sum + a.points, 0);
    const total = group1 + group2 + group3;
    
    // Update totals
    document.getElementById('totalPoints').textContent = total;
    document.getElementById('group1Points').textContent = Math.min(group1, 40);
    document.getElementById('group2Points').textContent = Math.min(group2, 40);
    document.getElementById('group3Points').textContent = Math.min(group3, 40);
    
    // Update progress bars
    document.getElementById('group1Fill').style.width = Math.min((group1 / 40) * 100, 100) + '%';
    document.getElementById('group2Fill').style.width = Math.min((group2 / 40) * 100, 100) + '%';
    document.getElementById('group3Fill').style.width = Math.min((group3 / 40) * 100, 100) + '%';
    
    // Update status
    const allGroupsComplete = group1 >= 40 && group2 >= 40 && group3 >= 40;
    const totalComplete = total >= 120;
    
    let statusText = '';
    if (!allGroupsComplete) {
        const missing = [];
        if (group1 < 40) missing.push(`Group I: ${40 - group1}pt`);
        if (group2 < 40) missing.push(`Group II: ${40 - group2}pt`);
        if (group3 < 40) missing.push(`Group III: ${40 - group3}pt`);
        statusText = `Missing: ${missing.join(', ')}`;
    } else if (!totalComplete) {
        statusText = `Total: ${120 - total} more points needed`;
    } else {
        statusText = '✓ All requirements met!';
    }
    
    document.getElementById('minRequirementText').textContent = statusText;
    
    const badge = document.getElementById('statusBadge1');
    if (totalComplete && allGroupsComplete) {
        badge.className = 'status-badge completed';
        badge.textContent = '✓';
    } else {
        badge.className = 'status-badge pending';
        badge.textContent = '!';
    }
}

// Show success message
function showSuccess() {
    const msg = document.getElementById('successMessage');
    msg.classList.add('show');
    setTimeout(() => msg.classList.remove('show'), 3000);
}

// Show alert
function showAlert(message) {
    const msg = document.getElementById('alertMessage');
    msg.textContent = message;
    msg.classList.add('show');
    setTimeout(() => msg.classList.remove('show'), 3000);
}

// Save activities to localStorage
function saveActivities() {
    localStorage.setItem('ktuActivities', JSON.stringify(activities));
}

// Load activities from localStorage
function loadActivities() {
    const saved = localStorage.getItem('ktuActivities');
    if (saved) {
        activities = JSON.parse(saved);
        displayActivities();
    }
}

// Clear all data
function clearAllData() {
    if (confirm('Are you sure you want to delete all activities? This action cannot be undone.')) {
        activities = [];
        saveActivities();
        updateProgress();
        displayActivities();
    }
}
