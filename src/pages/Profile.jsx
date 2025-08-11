import React, { useState, useEffect } from 'react';
import API from '../api';

export default function Profile() {
  const [name, setName] = useState('');
  const [skills, setSkills] = useState('');
  const [github, setGithub] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await API.get('/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setName(res.data.name);
        setSkills(res.data.skills.join(', '));
        setGithub(res.data.github);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await API.put('/profile', {
        name,
        skills: skills.split(',').map(s => s.trim()),
        github
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Profile updated');
    } catch (err) {
      alert('Error updating profile');
    }
  };

  return (
    <div>
      <h2>My Profile</h2>
      <form onSubmit={handleSave}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
        <input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Skills (comma separated)" />
        <input value={github} onChange={(e) => setGithub(e.target.value)} placeholder="GitHub Link" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
