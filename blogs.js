
/* ==========================================
   VYOMSHIKHAR EDITORIAL BLOG SYSTEM
========================================== */

/* ==========================================
   1. CATEGORY DATABASE
========================================== */

const categories = [

    {
        name: "Political Science",
        subtitle: "Power, Politics & Democracy",
        image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=700",
        number: "01"
    },

    {
        name: "Psychology",
        subtitle: "Mind, Behaviour & Emotions",
        image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=700",
        number: "02"
    },

    {
        name: "Philosophy",
        subtitle: "Ideas, Logic & Wisdom",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=700",
        number: "03"
    },

    {
        name: "Sociology",
        subtitle: "Society, Culture & Change",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=700",
        number: "04"
    },

    {
        name: "History",
        subtitle: "Civilisations & Past Events",
        image: "https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=700",
        number: "05"
    },

    {
        name: "Constitution",
        subtitle: "Rights, Laws & Justice",
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=700",
        number: "06"
    },

    {
        name: "Literature",
        subtitle: "Poetry, Books & Stories",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700",
        number: "07"
    },

    {
        name: "Education",
        subtitle: "Learning & Development",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700",
        number: "08"
    },

    {
        name: "Technology",
        subtitle: "AI, Digital & Innovation",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700",
        number: "09"
    },

    {
        name: "Science",
        subtitle: "Discover the Universe",
        image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=700",
        number: "10"
    },

    {
        name: "Economics",
        subtitle: "Money, Markets & Economy",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=700",
        number: "11"
    },

    {
        name: "Geography",
        subtitle: "Earth, Nature & Places",
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=700",
        number: "12"
    },

    {
        name: "Environment",
        subtitle: "Nature & Sustainability",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700",
        number: "13"
    },

    {
        name: "Current Affairs",
        subtitle: "National & Global Updates",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=700",
        number: "14"
    },

    {
        name: "Personal Growth",
        subtitle: "Confidence & Self Discovery",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=700",
        number: "15"
    }
    

];

/* ==========================================
   2. ARTICLE DATABASE
========================================== */

const articles = [

    {
        id: 1,
        title: "What Is True Democracy?",
        category: "Political Science",
        date: "30 Nov 2026",
        timestamp: "2026-11-30",
        author: "VyomShikhar",
        time: "6 Min Read",
        image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200",
        description: "Democracy is more than elections. Explore equality, freedom, justice and the real power of people.",
        featured: true,
        tags: ["Democracy", "Politics", "Equality"],
        content: [
            {
                heading: "Beyond the Meaning of Democracy",
                text: "Democracy is a system of governance in which people have the power to participate in political decision-making. However, its meaning extends beyond the process of casting votes. It represents a commitment to equality, freedom, accountability and public participation."
            },
            {
                heading: "The Role of Citizens",
                text: "Citizens are not merely spectators in a democracy. They participate in elections, public discussions, community activities and constructive criticism. An informed citizen can contribute to stronger democratic institutions."
            },
            {
                heading: "Essential Principles of Democracy",
                list: [
                    "Equality before the law.",
                    "Freedom of expression.",
                    "Fair and transparent elections.",
                    "Protection of individual rights.",
                    "Accountability of elected representatives."
                ]
            },
            {
                heading: "A Thought to Remember",
                quote: "Democracy becomes meaningful when people participate not only in choosing their leaders but also in shaping their society."
            }
        ]
    },

    {
        id: 2,
        title: "Understanding the Human Mind",
        category: "Psychology",
        date: "29 Nov 2026",
        timestamp: "2026-11-29",
        author: "VyomShikhar",
        time: "7 Min Read",
        image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1200",
        description: "Explore human thoughts, emotions, memory and the fascinating world of psychological behaviour.",
        featured: true,
        tags: ["Mind", "Behaviour", "Emotions"],
        content: [
            {
                heading: "What Is Psychology?",
                text: "Psychology is the scientific study of the mind and behaviour. It explores how people think, learn, remember, feel and interact with their surroundings."
            },
            {
                heading: "Understanding Human Behaviour",
                text: "Human behaviour is influenced by multiple factors, including experiences, environment, learning, emotions and social relationships. Psychology provides different approaches to understanding these influences."
            },
            {
                heading: "Why Psychology Matters",
                list: [
                    "Developing self-awareness.",
                    "Understanding emotions.",
                    "Improving communication.",
                    "Recognising behavioural patterns.",
                    "Understanding human relationships."
                ]
            },
            {
                heading: "Conclusion",
                text: "Psychology encourages us to observe, question and understand human behaviour with greater awareness and empathy."
            }
        ]
    },

    {
        id: 3,
        title: "The Art of Critical Thinking",
        category: "Philosophy",
        date: "27 Nov 2026",
        timestamp: "2026-11-27",
        author: "VyomShikhar",
        time: "5 Min Read",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200",
        description: "Discover the importance of reasoning, questioning and independent thinking in everyday life.",
        featured: true,
        tags: ["Logic", "Reasoning", "Thinking"],
        content: [
            {
                heading: "The Meaning of Critical Thinking",
                text: "Critical thinking is the ability to examine information, question assumptions and develop conclusions through reason and evidence."
            },
            {
                heading: "The Power of Questions",
                text: "A thoughtful person does not simply accept every statement. They ask questions, examine different explanations and consider whether the available evidence supports a particular conclusion."
            },
            {
                heading: "Develop Your Thinking",
                list: [
                    "Ask meaningful questions.",
                    "Read from different perspectives.",
                    "Examine evidence before forming opinions.",
                    "Recognise personal assumptions.",
                    "Be willing to reconsider your conclusions."
                ]
            },
            {
                heading: "Conclusion",
                text: "Independent thinking is a lifelong practice. It transforms information into understanding and understanding into wisdom."
            }
        ]
    },

    {
        id: 4,
        title: "Understanding Indian Society",
        category: "Sociology",
        date: "25 Nov 2026",
        timestamp: "2026-11-25",
        author: "VyomShikhar",
        time: "6 Min Read",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200",
        description: "Explore social institutions, culture, diversity and the changing structure of Indian society.",
        tags: ["Society", "Culture", "Social Change"],
        content: [
            {
                heading: "What Is Society?",
                text: "Society is a network of relationships between individuals and groups. It develops through shared values, institutions, traditions and social interactions."
            },
            {
                heading: "Understanding Diversity",
                text: "Indian society reflects remarkable linguistic, cultural and regional diversity. Its communities and traditions contribute to a continuously evolving social structure."
            },
            {
                heading: "Social Transformation",
                text: "Education, technology, urbanisation, economic development and social movements contribute to changes in institutions and everyday social life."
            },
            {
                heading: "Conclusion",
                text: "Sociology helps us examine relationships, social structures, inequality and the possibilities of inclusive development."
            }
        ]
    },

    {
        id: 5,
        title: "The Journey of Indian Independence",
        category: "History",
        date: "23 Nov 2026",
        timestamp: "2026-11-23",
        author: "VyomShikhar",
        time: "8 Min Read",
        image: "https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=1200",
        description: "Discover the historical movements, important events and people behind India's freedom struggle.",
        tags: ["Indian History", "Freedom", "Independence"],
        content: [
            {
                heading: "A Historic Struggle",
                text: "India's freedom movement developed through decades of political resistance, social reform and public participation against British colonial rule."
            },
            {
                heading: "Major Historical Events",
                list: [
                    "Revolt of 1857.",
                    "Formation of Indian National Congress in 1885.",
                    "Swadeshi Movement in 1905.",
                    "Non-Cooperation Movement in 1920.",
                    "Civil Disobedience Movement in 1930.",
                    "Quit India Movement in 1942."
                ]
            },
            {
                heading: "Independence",
                text: "India became independent on 15 August 1947. The freedom struggle remains essential to understanding the country's political and social development."
            }
        ]
    },

    {
        id: 6,
        title: "Fundamental Rights of India",
        category: "Constitution",
        date: "21 Nov 2026",
        timestamp: "2026-11-21",
        author: "VyomShikhar",
        time: "8 Min Read",
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200",
        description: "Understand the constitutional protections that safeguard liberty, equality and human dignity.",
        tags: ["Constitution", "Rights", "India"],
        content: [
            {
                heading: "Introduction",
                text: "Fundamental Rights are provided in Part III of the Indian Constitution, covering Articles 12 to 35. They establish important protections for individual liberty and equality."
            },
            {
                heading: "Six Categories of Fundamental Rights",
                list: [
                    "Right to Equality — Articles 14 to 18.",
                    "Right to Freedom — Articles 19 to 22.",
                    "Right against Exploitation — Articles 23 to 24.",
                    "Right to Freedom of Religion — Articles 25 to 28.",
                    "Cultural and Educational Rights — Articles 29 to 30.",
                    "Right to Constitutional Remedies — Article 32."
                ]
            },
            {
                heading: "Why Do They Matter?",
                text: "These rights protect individual dignity and liberty and provide constitutional remedies in cases of violations, subject to constitutional provisions."
            }
        ]
    },

    {
        id: 7,
        title: "Literature: A Mirror of Human Life",
        category: "Literature",
        date: "19 Nov 2026",
        timestamp: "2026-11-19",
        author: "VyomShikhar",
        time: "5 Min Read",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200",
        description: "Explore how poetry, novels and stories express emotions, experiences and social realities.",
        tags: ["Books", "Poetry", "Writing"],
        content: [
            {
                heading: "The World of Literature",
                text: "Literature is an expression of human imagination, emotion and experience. Through poetry, novels, essays and drama, writers explore the complexities of life."
            },
            {
                heading: "Literature and Society",
                text: "Literary works often reflect the social, cultural and historical realities of their time. They can challenge conventions and introduce new ways of seeing the world."
            },
            {
                heading: "Conclusion",
                text: "Literature develops imagination, empathy and the ability to understand experiences beyond our own."
            }
        ]
    },

    {
        id: 8,
        title: "The Future of Artificial Intelligence",
        category: "Technology",
        date: "17 Nov 2026",
        timestamp: "2026-11-17",
        author: "VyomShikhar",
        time: "7 Min Read",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200",
        description: "Explore the changing relationship between artificial intelligence, people, education and innovation.",
        tags: ["AI", "Innovation", "Future"],
        featured: true,
        content: [
            {
                heading: "Understanding Artificial Intelligence",
                text: "Artificial Intelligence is a field of computing concerned with creating systems that can perform tasks such as recognising patterns, processing language and making predictions."
            },
            {
                heading: "AI and Education",
                text: "AI-powered applications can support personalised learning, explain difficult topics and help learners practise new skills. However, human guidance and critical thinking remain important."
            },
            {
                heading: "Challenges of AI",
                list: [
                    "Data privacy.",
                    "Misinformation and inaccurate outputs.",
                    "Algorithmic bias.",
                    "Responsible use of automation.",
                    "Human oversight and accountability."
                ]
            }
        ]
    },

    {
        id: 9,
        title: "Education Beyond Textbooks",
        category: "Education",
        date: "15 Nov 2026",
        timestamp: "2026-11-15",
        author: "VyomShikhar",
        time: "5 Min Read",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200",
        description: "Discover the importance of practical knowledge, creativity and lifelong learning.",
        tags: ["Learning", "Students", "Education"],
        content: [
            {
                heading: "Education as a Lifelong Journey",
                text: "Education is not limited to schools and textbooks. It includes the continuous development of knowledge, values, practical abilities and understanding."
            },
            {
                heading: "Learning Through Experience",
                text: "Reading, observation, teamwork, communication and creative problem-solving help learners connect knowledge with real situations."
            },
            {
                heading: "Conclusion",
                text: "Meaningful education encourages curiosity, confidence and independent thought."
            }
        ]
    },

    {
        id: 10,
        title: "Climate Change and Our Planet",
        category: "Science",
        date: "13 Nov 2026",
        timestamp: "2026-11-13",
        author: "VyomShikhar",
        time: "6 Min Read",
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
        description: "Understand global warming, environmental science and the future of our planet.",
        tags: ["Climate", "Science", "Environment"],
        content: [
            {
                heading: "What Is Climate Change?",
                text: "Climate change refers to long-term changes in temperatures and weather patterns. Human activities, especially greenhouse gas emissions, are the dominant cause of recent global warming."
            },
            {
                heading: "Its Global Impact",
                text: "Climate change affects ecosystems, agriculture, water resources, health and communities around the world."
            },
            {
                heading: "Conclusion",
                text: "Scientific understanding and informed decisions are essential for addressing environmental challenges."
            }
        ]
    },

    {
        id: 11,
        title: "Understanding the Indian Economy",
        category: "Economics",
        date: "11 Nov 2026",
        timestamp: "2026-11-11",
        author: "VyomShikhar",
        time: "6 Min Read",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200",
        description: "Explore economic growth, markets, employment and the foundations of the Indian economy.",
        tags: ["Economics", "India", "Markets"],
        content: [
            {
                heading: "What Is an Economy?",
                text: "An economy is a system through which goods and services are produced, distributed and consumed. It involves households, businesses, governments and financial institutions."
            },
            {
                heading: "Understanding Economic Development",
                text: "Economic development involves more than increasing production. It also considers employment, education, infrastructure, health and improvements in living standards."
            },
            {
                heading: "Conclusion",
                text: "Understanding economics helps citizens examine public policy, resources and the decisions that influence everyday life."
            }
        ]
    },

    {
        id: 12,
        title: "The Beauty of Our Planet Earth",
        category: "Geography",
        date: "09 Nov 2026",
        timestamp: "2026-11-09",
        author: "VyomShikhar",
        time: "5 Min Read",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
        description: "Discover landscapes, geographical processes and the relationship between people and places.",
        tags: ["Earth", "Geography", "Nature"],
        content: [
            {
                heading: "Understanding Geography",
                text: "Geography examines the Earth, its physical features, environments, human communities and the relationships between people and places."
            },
            {
                heading: "Physical and Human Geography",
                text: "Physical geography explores landforms, climate, water and ecosystems, while human geography studies population, culture, settlements and economic activities."
            },
            {
                heading: "Conclusion",
                text: "Geography helps us understand the connections between natural environments and human societies."
            }
        ]
    },

    {
        id: 13,
        title: "Protecting Nature for Future Generations",
        category: "Environment",
        date: "07 Nov 2026",
        timestamp: "2026-11-07",
        author: "VyomShikhar",
        time: "5 Min Read",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
        description: "Explore conservation, biodiversity and sustainable ways of living.",
        tags: ["Nature", "Biodiversity", "Sustainability"],
        content: [
            {
                heading: "Why the Environment Matters",
                text: "Natural ecosystems provide essential resources and services, including clean air, water, fertile soil and habitats for diverse forms of life."
            },
            {
                heading: "Conservation and Sustainability",
                text: "Protecting forests, conserving biodiversity, reducing pollution and using resources responsibly contribute to environmental sustainability."
            },
            {
                heading: "Conclusion",
                text: "Environmental responsibility requires awareness, collective action and long-term thinking."
            }
        ]
    },

    {
        id: 14,
        title: "Understanding the World Through Current Affairs",
        category: "Current Affairs",
        date: "05 Nov 2026",
        timestamp: "2026-11-05",
        author: "VyomShikhar",
        time: "5 Min Read",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200",
        description: "Discover why national and international developments matter to informed citizens.",
        tags: ["World News", "Awareness", "Current Affairs"],
        content: [
            {
                heading: "Why Current Affairs Matter",
                text: "Current affairs help us understand ongoing developments in politics, economics, science, society and international relations."
            },
            {
                heading: "Developing an Informed Perspective",
                text: "Reading reliable sources, checking dates, comparing different viewpoints and examining evidence can help readers develop balanced perspectives."
            },
            {
                heading: "Conclusion",
                text: "Awareness of current events encourages informed participation in society. Always verify important developments using reliable and up-to-date sources."
            }
        ]
    },

    {
        id: 15,
        title: "The Psychology of Personal Growth",
        category: "Personal Growth",
        date: "03 Nov 2026",
        timestamp: "2026-11-03",
        author: "VyomShikhar",
        time: "5 Min Read",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200",
        description: "Explore self-awareness, positive habits, confidence and the process of personal development.",
        tags: ["Confidence", "Habits", "Growth"],
        content: [
            {
                heading: "What Is Personal Growth?",
                text: "Personal growth is an ongoing process of understanding oneself, developing abilities and improving the way we respond to everyday challenges."
            },
            {
                heading: "Building Meaningful Habits",
                list: [
                    "Set realistic and clear goals.",
                    "Make time for reading and learning.",
                    "Practise effective communication.",
                    "Reflect on your progress.",
                    "Remain open to feedback."
                ]
            },
            {
                heading: "Conclusion",
                text: "Growth is not about becoming perfect. It is about learning, adapting and making thoughtful progress over time."
            }
        ]
    },
    
    

{
    id: 16,
    title: "Learning from Others: How Society Shapes Human Behaviour",
    category: "Psychology",
    date: "30 Nov 2026",
    timestamp: "2026-11-30",
    author: "VyomShikhar",
    time: "10 Min Read",

    image: "Images/slt img.png",

    description: "Explore Albert Bandura's Social Learning Theory, the Bobo Doll Experiment, observational learning, social influence, and Rahim Das's timeless philosophy of Sangati to understand how society shapes human behaviour.",

    tags: [
        "Social Learning Theory",
        "Albert Bandura",
        "Bobo Doll Experiment",
        "Observational Learning",
        "Human Behaviour",
        "Social Psychology",
        "Rahim Das",
        "Sangati",
        "Personality Development"
    ],

    content: [

        {
            heading: "Introduction: How Society Shapes Human Behaviour",
            text: "Human beings are social creatures whose behaviour, personality, attitudes, and values develop through continuous interaction with their surroundings. From childhood, individuals learn by observing parents, teachers, friends, and society. Albert Bandura's Social Learning Theory explains how people acquire behaviour through observation and imitation, while Rahim Das's philosophy of Sangati highlights the importance of the company we keep. Together, these perspectives reveal how social environments influence human development."
        },

        {
            heading: "Albert Bandura: The Psychologist Behind Social Learning Theory",
            text: "Albert Bandura (1925–2021) was a renowned Canadian-American psychologist who made significant contributions to social psychology and educational psychology. He challenged the traditional belief that learning happens only through direct experience, rewards, and punishment. Bandura explained that individuals can also learn by watching others. His Social Learning Theory later developed into Social Cognitive Theory, which recognises the important role of observation, thinking, motivation, and personal beliefs in human behaviour."
        },

        {
            heading: "What Is Social Learning Theory?",
            text: "Social Learning Theory explains that individuals learn new behaviours, attitudes, habits, and social skills by observing and imitating others. A child may learn kindness by watching parents, discipline by observing teachers, and communication skills by interacting with friends. Learning does not always require direct personal experience. Sometimes, simply observing another person's actions and their consequences is enough to influence future behaviour. This process is called observational learning."
        },

        {
            heading: "The Famous Bobo Doll Experiment",
            text: "One of Bandura's most influential studies was the Bobo Doll Experiment, conducted with Dorothea Ross and Sheila Ross in the early 1960s. In this experiment, children observed adults behaving aggressively or non-aggressively towards an inflatable Bobo doll. Researchers later observed the children's behaviour during play. Children who had watched aggressive adult models were more likely to reproduce similar aggressive actions. The experiment demonstrated that children can acquire behaviour through observation without directly experiencing rewards or punishment. It also highlighted the influence of parents, teachers, and other role models on children's development."
        },

        {
            heading: "Four Essential Processes of Observational Learning",
            text: "According to Bandura, observational learning involves four essential psychological processes:",
            list: [
                "Attention: An individual must notice and focus on the behaviour of another person.",
                "Retention: The observed behaviour must be remembered and stored in memory.",
                "Reproduction: The individual must possess the ability to reproduce the observed behaviour.",
                "Motivation: The individual needs a reason or incentive to perform the learned behaviour."
            ]
        },

        {
            heading: "Important Concepts of Social Learning Theory",
            list: [
                "Observational Learning: Learning new behaviour by watching other people.",
                "Imitation: Reproducing the actions or behaviour of another individual.",
                "Modelling: Demonstrating behaviour that others can observe and potentially adopt.",
                "Vicarious Reinforcement: Becoming more likely to imitate behaviour after observing another person receive a positive consequence.",
                "Vicarious Punishment: Becoming less likely to imitate behaviour after observing another person experience negative consequences.",
                "Self-Efficacy: An individual's belief in their ability to successfully perform a particular task.",
                "Reciprocal Determinism: The continuous interaction between personal factors, behaviour, and the environment."
            ]
        },

        {
            heading: "Understanding Reciprocal Determinism",
            text: "Bandura explained that human behaviour is influenced by three interconnected factors: personal characteristics, individual behaviour, and the surrounding environment. These factors continuously influence one another. For example, a student joins a group of hardworking friends. Their positive environment encourages better study habits, while the student's improved participation may also motivate other group members. This shows that individuals influence society while society also influences individuals."
        },

        {
            heading: "The Power of Role Models in Human Development",
            text: "Role models play an important part in shaping personality and social behaviour. Children often observe parents, teachers, siblings, and friends. Young people may learn leadership from inspiring individuals, discipline from teachers, and cooperation from classmates. Positive role models can encourage honesty, empathy, confidence, responsibility, and respect. Similarly, repeated exposure to negative behavioural models may influence individuals towards aggression, dishonesty, or irresponsible habits."
        },

        {
            heading: "The Role of Society in Social Learning",
            text: "Human behaviour develops within different social environments. Family introduces early values and habits. Schools develop discipline, cooperation, and responsibility. Peer groups influence interests, attitudes, and decisions. Media and digital platforms provide additional behavioural models. Culture and community shape traditions, social expectations, and moral understanding. These social institutions collectively contribute to personality development and social behaviour."
        },

        {
            heading: "Cause-and-Effect: How Social Influence Changes Behaviour",
            list: [
                "Positive role models can encourage honesty, discipline, and responsible behaviour.",
                "Negative role models may increase the possibility of adopting undesirable habits.",
                "Supportive friends can improve confidence, motivation, and cooperation.",
                "Negative peer pressure may encourage unhealthy decisions.",
                "Educational encouragement can strengthen self-efficacy and academic motivation.",
                "Observing aggressive behaviour may influence the development of aggressive responses.",
                "Positive social recognition can motivate individuals to repeat constructive actions."
            ]
        },

        {
            heading: "Rahim Das: The Timeless Wisdom of Sangati",
            text: "Centuries before modern psychological research, the renowned Indian poet Rahim Das expressed a profound understanding of social influence through his poetry. His concept of Sangati refers to the company, association, and social environment in which an individual lives and develops. His teachings highlight how relationships and surroundings can influence human character, values, and behaviour."
        },

        {
            heading: "Rahim's Famous Doha on Sangati",
            quote: "कदली सीप भुजंग मुख, स्वाति एक गुन तीन। जैसी संगति बैठिए, तैसोई फल दीन॥"
        },

        {
            heading: "English Translation and Meaning",
            text: "The same raindrop of the Swati constellation produces different results depending on where it falls. Similarly, the company one keeps influences the direction of one's character and life. Through this Doha, Rahim communicates that a person's surroundings and associations can influence their thoughts, habits, and personality. Good company encourages wisdom and positive values, while negative associations may lead towards undesirable behaviour."
        },

        {
            heading: "Positive and Negative Sangati",
            list: [
                "Positive Sangati: Encourages knowledge, honesty, kindness, discipline, cooperation, and personal growth.",
                "Negative Sangati: May encourage dishonesty, aggression, irresponsibility, unhealthy habits, and poor decision-making.",
                "Supportive Relationships: Build emotional strength, confidence, and a sense of belonging.",
                "Wise Companionship: Encourages learning, critical thinking, and responsible choices."
            ]
        },

        {
            heading: "Bandura and Rahim Das: A Connection Between Psychology and Indian Wisdom",
            text: "Although Albert Bandura and Rahim Das belonged to different historical and intellectual traditions, their ideas offer an interesting conceptual connection. Bandura scientifically explains how people learn through observation, imitation, and modelling. Rahim highlights how company and association influence human character. Both perspectives recognise the importance of social surroundings in human development. Their approaches are different: Bandura's theory is grounded in psychological research, whereas Rahim's Sangati is a literary and ethical teaching."
        },

        {
            heading: "Practical Applications in Everyday Life",
            list: [
                "Family: Parents can demonstrate honesty, patience, respect, and responsibility.",
                "Education: Teachers can become positive role models through their actions and communication.",
                "Friendship: Choosing supportive friends can encourage personal and academic growth.",
                "Social Media: Individuals should critically evaluate the behaviour and messages they observe online.",
                "Leadership: Ethical leaders can inspire cooperation, accountability, and social responsibility.",
                "Community: Positive social activities can promote empathy, unity, and constructive behaviour."
            ]
        },

        {
            heading: "Critical Understanding: Does Society Completely Control Behaviour?",
            text: "Social Learning Theory does not suggest that individuals blindly imitate everything they observe. Personal beliefs, emotions, intelligence, experiences, motivation, and individual choices also influence behaviour. Two people may observe the same action but respond differently. Therefore, society plays an important role in shaping human behaviour, but individuals also have the ability to think independently, reject negative influences, and change their actions."
        },

        {
            heading: "Conclusion: Become a Positive Influence",
            text: "Albert Bandura explains how individuals learn through observation, imitation, modelling, and social interaction. Rahim Das reminds us that the company we keep can influence our character and the direction of our lives. Together, these perspectives deliver a meaningful message: human beings learn from society, influence society, and contribute to the development of future generations. By choosing positive company, developing independent thinking, and becoming responsible role models, we can build a wiser, healthier, and more compassionate society."
        }

    ]
}
]

/* ==========================================
   3. ELEMENTS AND STATE
========================================== */

const categoryGrid = document.getElementById("categoryGrid");
const featureTrack = document.getElementById("featureTrack");
const featureDots = document.getElementById("featureDots");

const articleGrid = document.getElementById("articleGrid");

const blogSearch = document.getElementById("blogSearch");
const clearSearch = document.getElementById("clearSearch");
const sortBlogs = document.getElementById("sortBlogs");

const activeHeading = document.getElementById("activeHeading");
const resultCount = document.getElementById("resultCount");
const loadMore = document.getElementById("loadMore");

const reader = document.getElementById("reader");

let selectedCategory = "All";
let searchText = "";
let visibleArticles = 6;
let activeArticle = null;

let slideIndex = 0;
let slideInterval = null;

const PAGE_SIZE = 6;

/* ==========================================
   4. CATEGORY CARDS
========================================== */

function renderCategories() {

    categoryGrid.innerHTML = "";

    categories.forEach((category, index) => {

        const card = document.createElement("div");

        card.className = "category-card";

        card.style.animationDelay = `${index * 0.06}s`;

        card.innerHTML = `

            <img
                src="${category.image}"
                alt="${category.name}"
                loading="lazy">

            <div class="category-arrow">↗</div>

            <div class="category-card-content">

                <small>SUBJECT ${category.number}</small>

                <h3>${category.name}</h3>

                <p>${category.subtitle}</p>

            </div>

        `;

        card.addEventListener("click", () => {

            selectedCategory = category.name;
            visibleArticles = PAGE_SIZE;

            updateArticles();

            document.getElementById("stories").scrollIntoView({
                behavior: "smooth"
            });

        });

        categoryGrid.appendChild(card);

    });

}

/* ==========================================
   5. FILTER ARTICLES
========================================== */

function getFilteredArticles() {

    let result = [...articles];

    if (selectedCategory !== "All") {

        result = result.filter(article =>
            article.category === selectedCategory
        );

    }

    if (searchText.trim()) {

        const keyword = searchText.toLowerCase();

        result = result.filter(article => {

            const text = [
                article.title,
                article.category,
                article.description,
                article.author,
                ...article.tags
            ].join(" ").toLowerCase();

            return text.includes(keyword);

        });

    }

    if (sortBlogs.value === "latest") {

        result.sort((a, b) => b.timestamp.localeCompare(a.timestamp));

    }

    if (sortBlogs.value === "oldest") {

        result.sort((a, b) => a.timestamp.localeCompare(b.timestamp));

    }

    if (sortBlogs.value === "az") {

        result.sort((a, b) => a.title.localeCompare(b.title));

    }

    return result;

}

/* ==========================================
   6. RENDER ARTICLE CARDS
========================================== */

function updateArticles() {

    const filtered = getFilteredArticles();

    const visible = filtered.slice(0, visibleArticles);

    articleGrid.innerHTML = "";

    activeHeading.textContent =
        selectedCategory === "All"
            ? "All Articles"
            : selectedCategory;

    resultCount.textContent =
        `${filtered.length} Articles Found`;

    if (!filtered.length) {

        articleGrid.innerHTML = `
            <div class="empty-result">
                <h3>No Stories Found</h3>
                <p>Try a different keyword or explore another subject.</p>
            </div>
        `;

        loadMore.style.display = "none";

        return;

    }

    visible.forEach((article, index) => {

        const card = document.createElement("div");

        card.className = "story-card";

        card.style.animationDelay = `${index * 0.06}s`;

        card.innerHTML = `

            <div class="story-image">

                <img
                    src="${article.image}"
                    alt="${article.title}"
                    loading="lazy">

                <span class="story-category">
                    ${article.category}
                </span>

            </div>

            <div class="story-body">

                <div class="story-meta">

                    <span>${article.date}</span>

                    <span>${article.time}</span>

                </div>

                <h3>${article.title}</h3>

                <p>${article.description}</p>

                <button class="story-read" type="button">
                    READ THE STORY ↗
                </button>

            </div>

        `;

        card.querySelector(".story-read").addEventListener("click", () => {
            openArticle(article.id);
        });

        articleGrid.appendChild(card);

    });

    loadMore.style.display =
        visibleArticles < filtered.length ? "inline-block" : "none";

}

/* ==========================================
   7. SEARCH
========================================== */

blogSearch.addEventListener("input", () => {

    searchText = blogSearch.value.trim();

    clearSearch.style.display =
        searchText ? "block" : "none";

    selectedCategory = "All";

    visibleArticles = PAGE_SIZE;

    updateArticles();

});

clearSearch.addEventListener("click", () => {

    blogSearch.value = "";

    searchText = "";

    clearSearch.style.display = "none";

    visibleArticles = PAGE_SIZE;

    updateArticles();

});

sortBlogs.addEventListener("change", updateArticles);

/* ==========================================
   8. LOAD MORE
========================================== */

loadMore.addEventListener("click", () => {

    visibleArticles += PAGE_SIZE;

    updateArticles();

});

/* ==========================================
   9. FEATURED SLIDER
========================================== */

function renderFeatured() {

    const featured = articles.filter(article => article.featured);

    featureTrack.innerHTML = "";
    featureDots.innerHTML = "";

    featured.forEach((article, index) => {

        const slide = document.createElement("div");

        slide.className = "feature-slide";

        slide.innerHTML = `

            <img src="${article.image}" alt="${article.title}">

            <div class="feature-copy">

                <span>EDITOR'S SELECTION / ${article.category.toUpperCase()}</span>

                <h3>${article.title}</h3>

                <p>${article.description}</p>

                <button type="button">READ THE STORY ↗</button>

            </div>

        `;

        slide.querySelector("button").addEventListener("click", () => {
            openArticle(article.id);
        });

        featureTrack.appendChild(slide);

        const dot = document.createElement("button");

        dot.setAttribute("aria-label", `Show featured story ${index + 1}`);

        dot.addEventListener("click", () => {
            showSlide(index);
            startAutoSlider();
        });

        featureDots.appendChild(dot);

    });

    showSlide(0);

}

function showSlide(index) {

    const slides = featureTrack.children;

    if (!slides.length) return;

    slideIndex = (index + slides.length) % slides.length;

    featureTrack.style.transform =
        `translateX(-${slideIndex * 100}%)`;

    Array.from(slides).forEach((slide, i) => {

        slide.classList.toggle("active", i === slideIndex);

    });

    Array.from(featureDots.children).forEach((dot, i) => {

        dot.classList.toggle("active", i === slideIndex);

    });

}

function startAutoSlider() {

    clearInterval(slideInterval);

    slideInterval = setInterval(() => {

        showSlide(slideIndex + 1);

    }, 5000);

}

document.getElementById("featureNext").addEventListener("click", () => {

    showSlide(slideIndex + 1);
    startAutoSlider();

});

document.getElementById("featurePrev").addEventListener("click", () => {

    showSlide(slideIndex - 1);
    startAutoSlider();

});

/* ==========================================
   10. ARTICLE READER
========================================== */

const mainSections = [
    ".blog-nav",
    ".magazine-hero",
    ".marquee",
    ".category-section",
    ".featured-section",
    ".story-section",
    ".about-section",
    ".magazine-footer"
];

function openArticle(id) {

    const article = articles.find(item => item.id === id);

    if (!article) return;

    activeArticle = article;

    mainSections.forEach(selector => {

        document.querySelector(selector).style.display = "none";

    });

    reader.classList.add("active");

    document.getElementById("readerTitle").textContent =
        article.title;

    document.getElementById("readerCategory").textContent =
        article.category.toUpperCase();

    document.getElementById("readerAuthor").textContent =
        "By " + article.author;

    document.getElementById("readerDate").textContent =
        article.date;

    document.getElementById("readerTime").textContent =
        article.time;

    const image = document.getElementById("readerImage");

    image.src = article.image;
    image.alt = article.title;

    // TAGS

    const tags = document.getElementById("readerTags");

    tags.innerHTML = "";

    article.tags.forEach(tag => {

        const span = document.createElement("span");

        span.textContent = "#" + tag;

        tags.appendChild(span);

    });

    // ARTICLE BODY

    const body = document.getElementById("readerArticle");

    body.innerHTML = "";

    article.content.forEach(section => {

        if (section.heading) {

            const h2 = document.createElement("h2");

            h2.textContent = section.heading;

            body.appendChild(h2);

        }

        if (section.text) {

            const p = document.createElement("p");

            p.textContent = section.text;

            body.appendChild(p);

        }

        if (section.quote) {

            const quote = document.createElement("blockquote");

            quote.textContent = section.quote;

            body.appendChild(quote);

        }

        if (section.list) {

            const ul = document.createElement("ul");

            section.list.forEach(item => {

                const li = document.createElement("li");

                li.textContent = item;

                ul.appendChild(li);

            });

            body.appendChild(ul);

        }

    });

    renderRelated(article);

    document.title = article.title + " | VyomShikhar";

    history.pushState(
        { articleId: article.id },
        "",
        "#article-" + article.id
    );

    window.scrollTo(0, 0);

    document.getElementById("readingProgress").style.width = "0%";

}

/* ==========================================
   11. BACK TO ARTICLES
========================================== */

function closeArticle() {

    reader.classList.remove("active");

    mainSections.forEach(selector => {

        document.querySelector(selector).style.display = "";

    });

    document.title = "Explore Knowledge | VyomShikhar";

    activeArticle = null;

    document.getElementById("readingProgress").style.width = "0%";

    history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
    );

    window.scrollTo({
        top: document.getElementById("stories").offsetTop - 70,
        behavior: "smooth"
    });

}

document.getElementById("backToStories").addEventListener("click", closeArticle);

window.addEventListener("popstate", () => {

    if (reader.classList.contains("active")) {
        closeArticle();
    }

});

/* ==========================================
   12. RELATED STORIES
========================================== */

function renderRelated(article) {

    const container = document.getElementById("relatedStories");

    container.innerHTML = "";

    const related = articles
        .filter(item =>
            item.id !== article.id &&
            item.category === article.category
        )
        .concat(
            articles.filter(item =>
                item.id !== article.id &&
                item.category !== article.category
            )
        )
        .slice(0, 2);

    related.forEach(item => {

        const card = document.createElement("div");

        card.className = "related-item";

        card.innerHTML = `

            <img src="${item.image}" alt="${item.title}">

            <div>
                <h3>${item.title}</h3>
                <span>${item.category} ↗</span>
            </div>

        `;

        card.addEventListener("click", () => {
            openArticle(item.id);
            window.scrollTo(0, 0);
        });

        container.appendChild(card);

    });

}

/* ==========================================
   13. READING PROGRESS
========================================== */

window.addEventListener("scroll", () => {

    if (!reader.classList.contains("active")) return;

    const article = document.getElementById("readerArticle");

    const rect = article.getBoundingClientRect();

    const total = article.offsetHeight - window.innerHeight;

    const progress = total <= 0
        ? 100
        : Math.min(100, Math.max(0, (-rect.top / total) * 100));

    document.getElementById("readingProgress").style.width =
        progress + "%";

});

/* ==========================================
   14. SHARE FUNCTIONALITY
========================================== */

document.getElementById("shareWhatsApp").addEventListener("click", () => {

    if (!activeArticle) return;

    const text = activeArticle.title + " - " + window.location.href;

    window.open(
        "https://wa.me/?text=" + encodeURIComponent(text),
        "_blank"
    );

});

document.getElementById("shareFacebook").addEventListener("click", () => {

    if (!activeArticle) return;

    window.open(
        "https://www.facebook.com/sharer/sharer.php?u=" +
        encodeURIComponent(window.location.href),
        "_blank"
    );

});

document.getElementById("shareCopy").addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText(window.location.href);

        document.getElementById("shareCopy").textContent = "Copied ✓";

    } catch (error) {

        alert("Please copy the page URL manually.");

    }

});

/* ==========================================
   15. INITIALIZE
========================================== */

function initializeMagazine() {

    renderCategories();

    renderFeatured();

    updateArticles();

    startAutoSlider();

}

initializeMagazine();
