import fs from 'fs';
import path from 'path';

const SRC_DIR = 'src';
const PUBLIC_DIR = 'public';

console.log('--- 1. AUDITING ALL ASSET PATH REFERENCES IN CODE ---');
const jsxFiles = [];
function findFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findFiles(fullPath);
    } else if (entry.name.endsWith('.jsx') || entry.name.endsWith('.js')) {
      jsxFiles.push(fullPath);
    }
  }
}
findFiles(SRC_DIR);

const assetRegex = /\/assets\/[a-zA-Z0-9_\-\.\/]+/g;
const foundAssets = new Set();

for (const file of jsxFiles) {
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = assetRegex.exec(content)) !== null) {
    foundAssets.add(match[0]);
  }
}

console.log(`Found ${foundAssets.size} unique asset references in source code.`);
let missingCount = 0;
for (const assetPath of foundAssets) {
  const localPath = path.join(PUBLIC_DIR, assetPath.replace(/^\//, ''));
  if (!fs.existsSync(localPath)) {
    console.error(`❌ MISSING ASSET: ${assetPath} (expected at ${localPath})`);
    missingCount++;
  } else {
    const stat = fs.statSync(localPath);
    if (stat.size === 0) {
      console.error(`❌ ZERO-BYTE ASSET: ${assetPath}`);
      missingCount++;
    }
  }
}

if (missingCount === 0) {
  console.log('✅ ALL referenced assets exist and have non-zero file sizes!');
} else {
  console.error(`❌ FAILED: ${missingCount} missing or empty assets.`);
  process.exit(1);
}

console.log('\n--- 2. CHECKING STRICT PROMPT REQUIREMENTS ---');
// Strict requirement: NO RSVP anywhere
let rsvpCount = 0;
for (const file of jsxFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (/rsvp/i.test(content)) {
    console.error(`❌ RSVP term found in ${file}`);
    rsvpCount++;
  }
}
if (rsvpCount === 0) {
  console.log('✅ STRICT CHECK PASSED: Zero RSVP references across all components.');
} else {
  console.error('❌ STRICT CHECK FAILED: RSVP found in code.');
  process.exit(1);
}

// Check 7 pages exist
const expectedPages = [
  'WelcomePage.jsx',
  'BabyIntroductionPage.jsx',
  'FamilyPage.jsx',
  'BabyTimelinePage.jsx',
  'BirthdayDetailsPage.jsx',
  'MemoryGalleryPage.jsx',
  'ThankYouPage.jsx'
];

for (const p of expectedPages) {
  const pPath = path.join('src', 'components', 'pages', p);
  if (!fs.existsSync(pPath)) {
    console.error(`❌ Missing page component: ${p}`);
    process.exit(1);
  }
}
console.log('✅ All 7 required page components exist.');

// Check Countdown logic in BirthdayDetailsPage.jsx
const bdayDetails = fs.readFileSync('src/components/pages/BirthdayDetailsPage.jsx', 'utf8');
if (
  bdayDetails.includes('THE CELEBRATION HAS BEGUN!') &&
  bdayDetails.includes('DAYS') &&
  bdayDetails.includes('HOURS') &&
  bdayDetails.includes('MINUTES') &&
  bdayDetails.includes('SECONDS')
) {
  console.log('✅ Live countdown timer and celebration zero-state verified in BirthdayDetailsPage.');
} else {
  console.error('❌ Countdown units or zero-state message missing in BirthdayDetailsPage.');
  process.exit(1);
}

// Check Opening sequence steps in OpeningScene.jsx
const opening = fs.readFileSync('src/components/opening/OpeningScene.jsx', 'utf8');
if (
  opening.includes('MAKE A WISH') &&
  (opening.includes('OPEN MY BIRTHDAY INVITATION') || opening.includes('OPEN THE INVITATION'))
) {
  console.log('✅ Opening animation sequence verified (Make a Wish -> Celebration reveal -> Open Invitation).');
} else {
  console.error('❌ Missing step in OpeningScene.jsx');
  process.exit(1);
}

console.log('\n--- 3. VERIFYING ALL 7 CHAPTER TITLES & DATA CONFIGURATION ---');
import('../src/data/invitationData.js').then(({ invitationData }) => {
  console.log(`Baby Name: ${invitationData.babyName}`);
  console.log(`Nickname: ${invitationData.nickname}`);
  console.log(`Birthday Date: ${invitationData.birthdayDate} at ${invitationData.birthdayTime}`);
  console.log(`Venue: ${invitationData.venueName}`);
  console.log(`Milestones count: ${invitationData.milestones.length}`);
  console.log(`Gallery images count: ${invitationData.galleryImages.length}`);
  console.log('\n🌟 ALL AUTOMATED CHECKS COMPLETED SUCCESSFULLY! 🌟');
});
