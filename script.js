import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = 'https://uxvpzhcgofbmxenhwwxf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4dnB6aGNnb2ZibXhlbmh3d3hmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0OTYzODYsImV4cCI6MjA4ODA3MjM4Nn0.WyNSPKakShi0lRXEqEGrPoxcUUdNDl6oJXTSgC0a-98';
const supabase = createClient(supabaseUrl, supabaseKey);

// DOM Elements
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const signupBtn = document.getElementById('signupBtn');
const loginBtn = document.getElementById('loginBtn');
const feedbackSection = document.getElementById('feedbackSection');
const feedbackInput = document.getElementById('feedbackInput');
const submitFeedback = document.getElementById('submitFeedback');
const feedbackList = document.getElementById('feedbackList');

// SIGN UP
signupBtn.addEventListener('click', async () => {
  const { data, error } = await supabase.auth.signUp({
    email: usernameInput.value + '@fake.com', // Supabase needs email
    password: passwordInput.value
  });
  if(error) return alert(error.message);
  alert('Signed up successfully! Now log in.');
});

// LOG IN
loginBtn.addEventListener('click', async () => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: usernameInput.value + '@fake.com',
    password: passwordInput.value
  });
  if(error) return alert(error.message);

  alert('Logged in!');
  document.getElementById('auth').style.display = 'none';
  feedbackSection.style.display = 'block';
  loadFeedbacks();
});

// SUBMIT FEEDBACK
submitFeedback.addEventListener('click', async () => {
  const feedbackText = feedbackInput.value.trim();
  if(!feedbackText) return;

  const { data, error } = await supabase
    .from('feedbacks')
    .insert([{ username: usernameInput.value, feedback: feedbackText }]);
  
  if(error) return alert(error.message);
  feedbackInput.value = '';
  loadFeedbacks();
});

// LOAD FEEDBACKS
async function loadFeedbacks() {
  let query = supabase.from('feedbacks').select('*');

  // Only admin sees all
  if(usernameInput.value !== 'Among') {
    query = query.eq('username', usernameInput.value);
  }

  const { data, error } = await query;
  if(error) return alert(error.message);

  feedbackList.innerHTML = '';
  data.forEach(f => {
    const li = document.createElement('li');
    li.textContent = `${f.username}: ${f.feedback}`;
    feedbackList.appendChild(li);
  });
}