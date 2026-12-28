import type { AcademicCourse, AcademicUnit, AcademicTopic } from './types';

type UnitSeed = { title: string; hours?: number; topics: string[]; completed?: boolean };
type CourseSeed = { code: string; name: string; credits: number; units: UnitSeed[]; assessment?: string; totalHours?: number };

const courses: CourseSeed[] = [
  { code:'PQT', name:'Probability and Queuing Theory', credits:4, totalHours:60, units:[
    {title:'Random Variables',hours:12,topics:['Probability concepts','Discrete and continuous random variables','Probability distribution function','Cumulative distribution function','Moments','Central and raw moments','Expectation and variance','Moment generating function (MGF)',"Tchebycheff's inequality",'Function of a random variable']},
    {title:'Theoretical Distributions',hours:12,topics:['Discrete distribution','Binomial distribution','Poisson distribution','MGF, Mean, Variance','Theoretical frequencies and applications','Continuous distribution','Exponential distribution','Normal distribution','MGF, Mean, Variance and applications']},
    {title:'Two-Dimensional Random Variables',hours:12,topics:['Joint distributions','Marginal and conditional distributions','Covariance','Correlation and linear regression','Central limit theorem (for independent and identically distributed random variables)']},
    {title:'Queuing Theory',hours:12,topics:['Queuing theory','Characteristics of a queuing model',"Kendall's notation",'Poisson queues','(M/M/1): (∞/FIFO) Model — system characteristics','(M/M/1): (∞/FIFO) Model — applications','(M/M/s): (∞/FIFO) Model — system characteristics','(M/M/s): (∞/FIFO) Model — applications','(M/M/1): (k/FIFO) Model — system characteristics','(M/M/1): (k/FIFO) Model — applications']},
    {title:'Markov Chain',hours:12,topics:['Markov process','Markov chain','One-step transition probability matrix','Chapman Kolmogorov theorem','Limiting probabilities','Classification of states of a Markov chain']}
  ]},
  { code:'SOC', name:'Social Engineering', credits:2, totalHours:30, units:[
    {title:'Social Ethics and Responsibilities',hours:10,topics:['Introduction to Social Engineering','Importance','Social Ethics','Vision & Mission towards society','Social Change','Individual Social Responsibility (ISR)','United Nations Sustainable Development Goals (UNSDGs)','Relevance & impact of Sustainable Development Goals (SDGs)']},
    {title:'Social Competencies',hours:10,topics:['Personal Responsibility Competencies (PRC) — Self-determination','Personal Responsibility Competencies (PRC) — Self-regulation','Personal Responsibility Competencies (PRC) — Well-being (PERMA)','Personal Responsibility Competencies (PRC) — Volunteerism','Social Responsibility Competencies (SRC)','Contributing to community & environment','Solving problems peacefully','Valuing diversity','Building relationships','Non-Governmental Organizations (NGO) — functions, types and approaches','Non-Profit Organizations (NPO)','Corporate Social Responsibility — evolution, benefits, types and legal mandate']},
    {title:'Social Entrepreneurship',hours:10,topics:['Social Marketing','Marketing mix','Social Marketing process','Social Entrepreneurship','History','Impact','Types','Social Entrepreneurs','Social Enterprises','Social Business Model Canvas']}
  ]},
  { code:'AI', name:'Artificial Intelligence', credits:3, totalHours:45, units:[
    {title:'Introduction to AI',hours:9,topics:['AI techniques','Problem solving with AI','AI models','Data acquisition and learning aspects in AI','Problem-solving process','Formulating problems','Problem types and characteristics','Problem space and search','Tic-Tac-Toe','Missionaries and Cannibals','Travelling Salesman Problem (TSP)']},
    {title:'Data Structures and Search',hours:9,topics:['Stacks','Queues','Trees','Graphs','General search','Agents and search','Search strategies and control','Breadth First Search (BFS)','Uniform Cost Search (UCS)','Depth First Search (DFS)','Depth-Limited Search (DLS)','Generate-and-Test','Best-First Search','A* Search']},
    {title:'Adversarial Search and Intelligent Agents',hours:9,topics:['Game Theory','Minimax Algorithm','Alpha-Beta Pruning','Constraint Satisfaction Problems (CSP)','Constraints and domains','Cryptarithmetic problems','Map Colouring','Rational Agents','Performance measures','Flexibility','Task Environments','Types of Agents']},
    {title:'Knowledge Representation',hours:9,topics:['Knowledge-Based Agents','Wumpus World','Propositional Logic','Predicate Logic','Syntax and Semantics','Inference','Unification','Rules','Semantic Networks','Frames','Reasoning under Uncertainty']},
    {title:'Planning and Expert Systems',hours:9,topics:['Planning Agents','Blocks World','Means-Ends Analysis','Machine Learning — concepts, methods and models','Expert Systems','Expert System Architecture']}
  ]},
  { code:'DAA', name:'Design and Analysis of Algorithms', credits:4, totalHours:75, units:[
    {title:'Introduction to Algorithm Design',hours:15,completed:true,topics:['Fundamentals of Algorithms','Correctness of Algorithm','Time Complexity Analysis','Insertion Sort — Line Count and Operation Count','Algorithm Design Paradigms','Designing an Algorithm and Its Analysis — Best, Worst and Average Case','Asymptotic Notations — Big-O, Big-Theta, little-o, little-omega and Big-Omega','Mathematical Analysis — Induction','Recurrence Relations and Solutions','Substitution Method','Recursion Tree Method','Recurrence Relation Examples and Solutions']},
    {title:'Divide and Conquer',hours:15,topics:['Maximum Subarray Problem','Binary Search','Complexity of Binary Search','Merge Sort','Time Complexity Analysis','Quick Sort and Its Time Complexity Analysis','Best, Worst and Average Case Analysis','Strassen’s Matrix Multiplication and Recurrence Relation','Time Complexity Analysis of Merge Sort','Largest Sub-array Sum and Its Time Complexity','Master Theorem — Proof and Examples','Finding Maximum and Minimum in an Array','Closest Pair Problem','Convex Hull Problem']},
    {title:'Greedy and Dynamic Programming',hours:15,topics:['Examples of Problems Solved Using Greedy and DP','Huffman Coding Using Greedy Approach','Comparison of Brute Force and Huffman Encoding','Knapsack Problem Using Greedy','Complexity Derivation of Knapsack Using Greedy','Tree Traversals','Minimum Spanning Tree — Greedy','Kruskal’s Algorithm','Prim’s Algorithm','Introduction to Dynamic Programming','0/1 Knapsack Using DP and Complexity','Matrix Chain Multiplication Using DP and Complexity','Longest Common Subsequence (LCS) Using DP and Example','Optimal Binary Search Tree (OBST) Using DP and Example']},
    {title:'Backtracking',hours:15,topics:['Branch and Bound','N-Queens Problem — Backtracking','Sum of Subsets Using Backtracking and Complexity','Graph Introduction','Hamiltonian Circuit — Backtracking','Knapsack Problem — Example and Complexity','Difference Between Backtracking, DP and Greedy','Travelling Salesman Problem Using Branch and Bound and Example','Graph Algorithms','Depth First Search (DFS)','Breadth First Search (BFS)','Shortest Path — Introduction','Floyd-Warshall Algorithm — Introduction, Sample Graph and Complexity']},
    {title:'Randomized and Approximation Algorithms',hours:15,topics:['Randomized Quick Sort and Complexity','String Matching Algorithm Examples','Rabin-Karp String Matching — Example','Approximation Algorithm','Vertex Covering','Introduction to Complexity Classes','P-Type Problems','Introduction to NP-Type Problems','Hamiltonian Cycle','NP-Complete — Introduction','Satisfiability Problem','NP-Hard Problems and Examples']}
  ]},
  { code:'DBMS', name:'Database Management Systems', credits:4, totalHours:60, assessment:'Internal assessment only · No end-semester examination', units:[
    {title:'Introduction',hours:12,topics:['Issues in File Processing System','Need for DBMS','Basic Terminologies of Database','Database System Architecture','Various Data Models','ER Diagram Basics and Extensions','Case Study — Database construction using ER diagram (University, Banking or Information System)']},
    {title:'Relational DBMS',hours:12,topics:['Conversion of ER Model to Relational Table','Case Study — Apply conversion concept','Discussion of Various Design Issues','Pitfalls in Relational Database Systems','Tuple Relational Calculus','Domain Relational Calculus','Calculus vs Algebra','Computational Capabilities','Case Study — Applying Relational Algebra for application queries']},
    {title:'SQL',hours:12,topics:['SQL Commands','Constraints','Joins','Set Operations','Subqueries','Views','PL-SQL','Triggers','Cursors','Case Study — Implement queries using SQL, PL-SQL, Cursor and Triggers']},
    {title:'Normalization',hours:12,topics:['Normalization','Need for Normalization','First Normal Form (1NF)','Second Normal Form (2NF)','Third Normal Form (3NF)','Fourth Normal Form (4NF)','Fifth Normal Form (5NF)','Case Study — Apply conversion rules and normalize the database']},
    {title:'Concurrency Control',hours:12,topics:['Storage Structure','Transaction Control','Concurrency Control Algorithms','Issues in Concurrent Execution','Failures and Recovery Algorithms','Case Study — Demonstrate project using course concepts','NoSQL — Document Oriented','NoSQL — Key Value Pairs','NoSQL — Column Oriented','NoSQL — Graph']}
  ]},
  { code:'IOT', name:'Internet of Things', credits:3, units:[
    {title:'Fundamentals of IoT',topics:['Evolution of Internet of Things','Enabling Technologies','IoT Architectures — oneM2M, IoTWF and Alternative IoT Models','Simplified IoT Architecture and Core IoT Functional Stack','Fog, Edge and Cloud in IoT','Functional Blocks of an IoT Ecosystem','Sensors, Actuators, Smart Objects and Connecting Smart Objects']},
    {title:'IoT Protocols',topics:['IoT Access Technologies','Physical and MAC Layers','Topology and Security — IEEE 802.15.4, 802.15.4g, 802.15.4e, 1901.2a, 802.11ah and LoRaWAN','Network Layer — IP versions, Constrained Nodes and Constrained Networks','Optimizing IP for IoT — From 6LoWPAN to 6Lo','Routing over Low Power and Lossy Networks','Application Transport Methods','Supervisory Control and Data Acquisition','Application Layer Protocols — CoAP and MQTT']},
    {title:'Design and Development',topics:['Design Methodology','Embedded Computing Logic','Microcontroller','System on Chips','IoT System Building Blocks','Arduino — Board Details and IDE Programming','Raspberry Pi — Interfaces and Python Programming']},
    {title:'Data Analytics and Supporting Services',topics:['Structured vs Unstructured Data','Data in Motion vs Data in Rest','Role of Machine Learning','NoSQL Databases','Hadoop Ecosystem','Apache Kafka and Apache Spark','Edge Streaming Analytics and Network Analytics','Xively Cloud for IoT','Python Web Application Framework — Django','AWS for IoT','System Management with NETCONF-YANG']},
    {title:'Case Studies / Industrial Applications',topics:['Cisco IoT System','IBM Watson IoT Platform','Manufacturing — Converged Plantwide Ethernet Model (CPwE)','Power Utility Industry — GridBlocks Reference Model','Smart and Connected Cities','Layered Architecture','Smart Lighting','Smart Parking Architecture','Smart Traffic Control']}
  ]}
];

export function buildAcademicSeed() {
  const courseRows: AcademicCourse[] = [];
  const unitRows: AcademicUnit[] = [];
  const topicRows: AcademicTopic[] = [];
  for (const c of courses) {
    const courseId = `sem4-${c.code.toLowerCase()}`;
    courseRows.push({id:courseId,code:c.code,name:c.name,semester:'Semester 4',credits:c.credits,totalHours:c.totalHours,assessment:c.assessment});
    c.units.forEach((u,i)=>{
      const unitId = `${courseId}-u${i+1}`;
      unitRows.push({id:unitId,courseId,title:`Unit ${i+1} — ${u.title}`,number:i+1,hours:u.hours});
      u.topics.forEach((t,j)=>topicRows.push({id:`${unitId}-t${j+1}`,unitId,title:t,completed:!!u.completed}));
    });
  }
  return {courseRows,unitRows,topicRows};
}
