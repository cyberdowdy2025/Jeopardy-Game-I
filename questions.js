const QUESTIONS = {
  virtualization: [
    { q: "What does a hypervisor do?", a: ["Manages virtual machines", "Scans for viruses", "Encrypts data", "Routes network traffic"], correct: 0, value: 100 },
    { q: "Which type of hypervisor runs directly on hardware?", a: ["Type 1", "Type 2", "Type 3", "Type 4"], correct: 0, value: 200 },
    { q: "What is a snapshot in virtualization?", a: ["A saved state of a VM", "A photo of the screen", "A backup file", "A network packet"], correct: 0, value: 300 },
    { q: "What does VDI stand for?", a: ["Virtual Desktop Infrastructure", "Virtual Data Integration", "Visual Display Interface", "Verified Digital Identity"], correct: 0, value: 400 },
    { q: "Which is NOT a benefit of virtualization?", a: ["Increased physical hardware", "Resource efficiency", "Easy backup", "Isolation"], correct: 0, value: 500 },
    { q: "What is the main purpose of a virtual switch?", a: ["Connect VMs on the same host", "Increase CPU speed", "Encrypt data", "Scan for malware"], correct: 0, value: 100 },
    { q: "Which company developed VMware?", a: ["VMware Inc.", "Microsoft", "Oracle", "Citrix"], correct: 0, value: 200 },
    { q: "What is live migration?", a: ["Moving a running VM to another host", "Installing updates", "Creating a backup", "Deleting old files"], correct: 0, value: 300 },
    { q: "What does VM stand for?", a: ["Virtual Machine", "Virtual Memory", "Visual Manager", "Verified Module"], correct: 0, value: 400 },
    { q: "Which is a Type 2 hypervisor?", a: ["VirtualBox", "VMware ESXi", "Hyper-V Server", "Xen"], correct: 0, value: 500 }
  ],
  networking: [
    { q: "What does LAN stand for?", a: ["Local Area Network", "Large Area Network", "Linear Access Node", "Logical Address Name"], correct: 0, value: 100 },
    { q: "Which device connects different networks?", a: ["Router", "Hub", "Repeater", "NIC"], correct: 0, value: 200 },
    { q: "What is the purpose of a switch?", a: ["Connect devices in a LAN", "Amplify signals", "Encrypt data", "Block malware"], correct: 0, value: 300 },
    { q: "What does WAN stand for?", a: ["Wide Area Network", "Wireless Access Node", "Web Application Network", "World Area Network"], correct: 0, value: 400 },
    { q: "Which topology connects all devices to a central hub?", a: ["Star", "Ring", "Bus", "Mesh"], correct: 0, value: 500 },
    { q: "What is a NIC?", a: ["Network Interface Card", "Network Integration Center", "Node Identification Code", "Network Internet Connection"], correct: 0, value: 100 },
    { q: "Which cable type uses light to transmit data?", a: ["Fiber optic", "Coaxial", "Twisted pair", "Ethernet"], correct: 0, value: 200 },
    { q: "What does bandwidth measure?", a: ["Data transfer rate", "Cable length", "Number of devices", "Signal strength"], correct: 0, value: 300 },
    { q: "Which device operates at Layer 1 of the OSI model?", a: ["Hub", "Switch", "Router", "Firewall"], correct: 0, value: 400 },
    { q: "What is the maximum length of a Cat5e cable segment?", a: ["100 meters", "50 meters", "200 meters", "500 meters"], correct: 0, value: 500 }
  ],
  protocols: [
    { q: "What does IP stand for?", a: ["Internet Protocol", "Internal Process", "Information Package", "Integrated Platform"], correct: 0, value: 100 },
    { q: "Which protocol is used for secure web browsing?", a: ["HTTPS", "HTTP", "FTP", "SMTP"], correct: 0, value: 200 },
    { q: "What is the purpose of DNS?", a: ["Translate domain names to IP addresses", "Encrypt emails", "Transfer files", "Send web pages"], correct: 0, value: 300 },
    { q: "Which port does HTTP use by default?", a: ["80", "443", "21", "25"], correct: 0, value: 400 },
    { q: "What does TCP guarantee?", a: ["Reliable data delivery", "Fast transmission", "Encryption", "Wireless connection"], correct: 0, value: 500 },
    { q: "What is an IPv4 address composed of?", a: ["Four octets", "Six segments", "Eight bytes", "Two parts"], correct: 0, value: 100 },
    { q: "Which protocol is connectionless?", a: ["UDP", "TCP", "FTP", "SMTP"], correct: 0, value: 200 },
    { q: "What does DHCP do?", a: ["Assigns IP addresses automatically", "Encrypts data", "Routes packets", "Scans for viruses"], correct: 0, value: 300 },
    { q: "Which IP address class is used for large networks?", a: ["Class A", "Class C", "Class D", "Class E"], correct: 0, value: 400 },
    { q: "What is the loopback address?", a: ["127.0.0.1", "192.168.1.1", "10.0.0.1", "255.255.255.0"], correct: 0, value: 500 }
  ],
  socialeng: [
    { q: "What is phishing?", a: ["Fraudulent emails to steal information", "A type of firewall", "A network protocol", "A password manager"], correct: 0, value: 100 },
    { q: "What is pretexting?", a: ["Creating a false scenario to gain trust", "Testing network security", "Encrypting messages", "Backing up data"], correct: 0, value: 200 },
    { q: "What is tailgating in security?", a: ["Following someone into a secure area", "Monitoring network traffic", "Copying files", "Installing malware"], correct: 0, value: 300 },
    { q: "What is baiting?", a: ["Leaving infected media for someone to find", "Sending fake emails", "Making phone calls", "Breaking passwords"], correct: 0, value: 400 },
    { q: "What is the best defense against social engineering?", a: ["User awareness training", "Antivirus software", "Firewalls", "Strong passwords"], correct: 0, value: 500 },
    { q: "What is vishing?", a: ["Voice phishing via phone calls", "Video surveillance", "Virtual shopping", "Virus scanning"], correct: 0, value: 100 },
    { q: "What is spear phishing?", a: ["Targeted phishing attack", "Random email spam", "Network scanning", "Password cracking"], correct: 0, value: 200 },
    { q: "What should you do if you receive a suspicious email?", a: ["Report it and delete it", "Click links to investigate", "Reply asking for details", "Forward to friends"], correct: 0, value: 300 },
    { q: "What is shoulder surfing?", a: ["Watching someone enter sensitive info", "Surfing the web", "Network monitoring", "File sharing"], correct: 0, value: 400 },
    { q: "What is quid pro quo?", a: ["Offering something in exchange for information", "A type of encryption", "A network device", "A password policy"], correct: 0, value: 500 }
  ],
  passwords: [
    { q: "What makes a password strong?", a: ["Length, complexity, and uniqueness", "Easy to remember", "Contains your name", "Short and simple"], correct: 0, value: 100 },
    { q: "What is two-factor authentication?", a: ["Using two methods to verify identity", "Having two passwords", "Logging in twice", "Using two devices"], correct: 0, value: 200 },
    { q: "What is a password manager?", a: ["Software that stores passwords securely", "A person who manages passwords", "A type of firewall", "A network protocol"], correct: 0, value: 300 },
    { q: "How often should you change passwords?", a: ["Regularly, especially if compromised", "Never", "Every day", "Only once"], correct: 0, value: 400 },
    { q: "What is a brute force attack?", a: ["Trying all possible password combinations", "Physical break-in", "Social engineering", "Virus infection"], correct: 0, value: 500 },
    { q: "What is the minimum recommended password length?", a: ["12 characters", "4 characters", "6 characters", "8 characters"], correct: 0, value: 100 },
    { q: "What is a passphrase?", a: ["A long password made of multiple words", "A secret question", "A PIN code", "A fingerprint"], correct: 0, value: 200 },
    { q: "What should you NOT do with passwords?", a: ["Share them or write them down", "Use special characters", "Make them long", "Change them regularly"], correct: 0, value: 300 },
    { q: "What is credential stuffing?", a: ["Using stolen credentials on multiple sites", "Creating strong passwords", "Encrypting passwords", "Managing passwords"], correct: 0, value: 400 },
    { q: "What is salting in password security?", a: ["Adding random data before hashing", "Making passwords taste better", "Encrypting files", "Scanning for viruses"], correct: 0, value: 500 }
  ]
};