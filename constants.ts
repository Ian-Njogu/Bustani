import { Event, Ministry, Sermon } from './types';

export const MINISTRIES: Ministry[] = [
  {
    id: 'm1',
    title: 'Youth Ministry',
    description: 'Empowering the next generation with faith, fellowship, and fun. We meet every Sunday afternoon.',
    image: 'https://picsum.photos/id/1011/600/400',
    leader: 'Rev. John Doe'
  },
  {
    id: 'm2',
    title: 'Woman\'s Guild',
    description: 'A vibrant community of women dedicated to service, prayer, and supporting the church vision.',
    image: 'https://picsum.photos/id/338/600/400',
    leader: 'Mrs. Jane Smith'
  },
  {
    id: 'm3',
    title: 'Men\'s Fellowship (PCMF)',
    description: 'Men coming together to sharpen one another and lead their families in God\'s way.',
    image: 'https://picsum.photos/id/433/600/400',
    leader: 'Elder James Kamau'
  },
  {
    id: 'm4',
    title: 'Praise & Worship',
    description: 'Leading the congregation in spirit-filled worship through music and arts.',
    image: 'https://picsum.photos/id/453/600/400',
    leader: 'Music Director'
  },
  {
    id: 'm5',
    title: 'Church School',
    description: 'Nurturing children in the knowledge of Christ with age-appropriate biblical teaching.',
    image: 'https://picsum.photos/id/514/600/400',
    leader: 'Teacher Mary'
  },
  {
    id: 'm6',
    title: 'Evangelism & Outreach',
    description: 'Taking the gospel beyond the four walls to our local community and beyond.',
    image: 'https://picsum.photos/id/289/600/400',
    leader: 'Deacon Paul'
  }
];

export const UPCOMING_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Harvest Thanksgiving Service',
    date: '2023-11-26',
    time: '09:00 AM',
    location: 'Main Sanctuary',
    description: 'Join us as we give thanks to the Lord for His provision throughout the year.',
    image: 'https://picsum.photos/id/76/800/600'
  },
  {
    id: 'e2',
    title: 'Youth Kesha (Night Vigil)',
    date: '2023-12-01',
    time: '09:00 PM',
    location: 'Church Hall',
    description: 'A night of prayer, worship, and word for the youth.',
    image: 'https://picsum.photos/id/158/800/600'
  },
  {
    id: 'e3',
    title: 'Christmas Carols Service',
    date: '2023-12-24',
    time: '06:00 PM',
    location: 'Main Sanctuary',
    description: 'Celebrate the birth of Jesus with beautiful hymns and carols.',
    image: 'https://picsum.photos/id/223/800/600'
  }
];

export const SERMONS: Sermon[] = [
  {
    id: 's1',
    title: 'The Power of Faith',
    speaker: 'Rev. Peter Njoroge',
    date: 'Nov 19, 2023',
    series: 'Walking in Victory',
    thumbnail: 'https://picsum.photos/id/1059/800/450',
    content: "Faith is the substance of things hoped for, the evidence of things not seen. In our walk with God, we are often called to step into the unknown. Just like Abraham who went out not knowing where he was going, we too must trust in the divine compass of God's word. \n\nWhen we face challenges that seem insurmountable, it is faith that bridges the gap between our current reality and God's promises. True faith is not just believing that God exists, but believing that He is a rewarder of those who diligently seek Him. It requires action. It requires stepping out of the boat like Peter. \n\nToday, let us examine where our faith lies. Is it in our own abilities, or is it anchored in the unchanging nature of our Creator? As we move forward this week, let's practice faith in the small things, knowing that He who is faithful in little is also faithful in much."
  },
  {
    id: 's2',
    title: 'Living a Purposeful Life',
    speaker: 'Rev. Peter Njoroge',
    date: 'Nov 12, 2023',
    series: 'Walking in Victory',
    thumbnail: 'https://picsum.photos/id/1015/800/450',
    content: "What does it mean to live with purpose? Many of us drift through life, reacting to circumstances rather than shaping them. But God has called us to be intentional. Jeremiah 29:11 reminds us that God has plans for us—plans for a hope and a future. \n\nLiving a purposeful life starts with identity. Knowing who you are in Christ is fundamental. You are not an accident. You are fearfully and wonderfully made. When you understand your identity, your purpose becomes clear. Your purpose is not just your job or your career; it is how you reflect Christ in whatever you do.\n\nTo walk in victory, we must align our daily choices with our eternal calling. Let us not waste the precious time we have been given. Let us number our days that we may gain a heart of wisdom."
  },
  {
    id: 's3',
    title: 'Grace Abounds',
    speaker: 'Guest Speaker',
    date: 'Nov 05, 2023',
    series: 'Grace Series',
    thumbnail: 'https://picsum.photos/id/1033/800/450',
    content: "Grace is often defined as unmerited favor. It is receiving what we do not deserve. But grace is also the power of God working in us to do what we cannot do on our own. \n\nThe Apostle Paul besought the Lord three times to remove a thorn in his flesh. And God's response was, 'My grace is sufficient for you, for my power is made perfect in weakness.' This is a profound truth. Our weaknesses are not barriers to God's work; they are the very platforms upon which His grace is displayed.\n\nIf you are feeling weak today, if you feel like you are failing, remember that grace abounds. Where sin abounds, grace abounds all the more. Let us stop striving in our own strength and rest in the finished work of the Cross."
  }
];