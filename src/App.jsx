import React, { use } from 'react'
import V_nav from './components/V_nav'
import Header from './components/Header'
import Filter from './components/Filter'
import Card from './components/Card'
import Footer from './components/Footer'


const App = () => {

  const users = [
  {
    username: "john_doe",
    fullName: "John Doe",
    bio: "Living life one day at a time",
    pfp: "https://randomuser.me/api/portraits/men/1.jpg",
    cover1: "https://picsum.photos/800/200?random=1",
    cover2: "https://picsum.photos/800/200?random=2",
    cover3: "https://picsum.photos/800/200?random=3",
    mediaCount: 120,
    followers: 540,
    following: 180
  },
  {
    username: "sarah_lee",
    fullName: "Sarah Lee",
    bio: "Coffee lover ☕",
    pfp: "https://randomuser.me/api/portraits/women/2.jpg",
    cover1: "https://picsum.photos/800/200?random=4",
    cover2: "https://picsum.photos/800/200?random=5",
    cover3: "https://picsum.photos/800/200?random=6",
    mediaCount: 98,
    followers: 1020,
    following: 300
  },
  {
    username: "alex_smith",
    fullName: "Alex Smith",
    bio: "Tech enthusiast 💻",
    pfp: "https://randomuser.me/api/portraits/men/3.jpg",
    cover1: "https://picsum.photos/800/200?random=7",
    cover2: "https://picsum.photos/800/200?random=8",
    cover3: "https://picsum.photos/800/200?random=9",
    mediaCount: 150,
    followers: 870,
    following: 220
  },
  {
    username: "emma_watson",
    fullName: "Emma Watson",
    bio: "Dream big ✨",
    pfp: "https://randomuser.me/api/portraits/women/4.jpg",
    cover1: "https://picsum.photos/800/200?random=10",
    cover2: "https://picsum.photos/800/200?random=11",
    cover3: "https://picsum.photos/800/200?random=12",
    mediaCount: 200,
    followers: 2100,
    following: 410
  },
  {
    username: "mike_jordan",
    fullName: "Mike Jordan",
    bio: "Basketball vibes 🏀",
    pfp: "https://randomuser.me/api/portraits/men/5.jpg",
    cover1: "https://picsum.photos/800/200?random=13",
    cover2: "https://picsum.photos/800/200?random=14",
    cover3: "https://picsum.photos/800/200?random=15",
    mediaCount: 75,
    followers: 650,
    following: 190
  },
  {
    username: "lisa_ray",
    fullName: "Lisa Ray",
    bio: "Travel addict 🌍",
    pfp: "https://randomuser.me/api/portraits/women/6.jpg",
    cover1: "https://picsum.photos/800/200?random=16",
    cover2: "https://picsum.photos/800/200?random=17",
    cover3: "https://picsum.photos/800/200?random=18",
    mediaCount: 134,
    followers: 1450,
    following: 380
  },
  {
    username: "david_clark",
    fullName: "David Clark",
    bio: "Fitness first 💪",
    pfp: "https://randomuser.me/api/portraits/men/7.jpg",
    cover1: "https://picsum.photos/800/200?random=19",
    cover2: "https://picsum.photos/800/200?random=20",
    cover3: "https://picsum.photos/800/200?random=21",
    mediaCount: 160,
    followers: 990,
    following: 260
  },
  {
    username: "anna_kim",
    fullName: "Anna Kim",
    bio: "Foodie 🍜",
    pfp: "https://randomuser.me/api/portraits/women/8.jpg",
    cover1: "https://picsum.photos/800/200?random=22",
    cover2: "https://picsum.photos/800/200?random=23",
    cover3: "https://picsum.photos/800/200?random=24",
    mediaCount: 88,
    followers: 720,
    following: 210
  },
  {
    username: "chris_evans",
    fullName: "Chris Evans",
    bio: "Movie buff 🎬",
    pfp: "https://randomuser.me/api/portraits/men/9.jpg",
    cover1: "https://picsum.photos/800/200?random=25",
    cover2: "https://picsum.photos/800/200?random=26",
    cover3: "https://picsum.photos/800/200?random=27",
    mediaCount: 210,
    followers: 1800,
    following: 500
  },
  {
    username: "nina_patel",
    fullName: "Nina Patel",
    bio: "Art & design 🎨",
    pfp: "https://randomuser.me/api/portraits/women/10.jpg",
    cover1: "https://picsum.photos/800/200?random=28",
    cover2: "https://picsum.photos/800/200?random=29",
    cover3: "https://picsum.photos/800/200?random=30",
    mediaCount: 140,
    followers: 1250,
    following: 330
  }
];

console.log(users);


  return (
    <main className='bg-[#f4f7fc] relative'>
      <V_nav />
      <Header />
      <Filter />
      <h4 className='mt-10 ml-32 text-xl font-semibold'>Found 2,281 influencers</h4>
      <div className="cards w-[88%] mt-8 ml-30 mb-5 rounded-2xl p-6 flex flex-wrap justify-center gap-6">
  {users.map((elem, idx) => (
    <Card
      key={idx}
      cover1={elem.cover1}
      cover2={elem.cover2}
      cover3={elem.cover3}
      pfp={elem.pfp}
      username={elem.username}
      fullName={elem.fullName}
      bio={elem.bio}
      media={elem.mediaCount}
      followers={elem.followers}
      following={elem.following}
    />
  ))}
        </div>
      <Footer />
    </main>
  )
}

export default App