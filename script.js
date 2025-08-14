// Arrow function with default parameters
const mergeProfiles = (profile1 = {}, profile2 = {}) => {
    // Use ternary operator to check if profiles have names
    const name1 = profile1.name ? profile1.name : "Unknown";
    const name2 = profile2.name ? profile2.name : "Unknown";
  
    console.log(`Merging profiles: ${name1} & ${name2}`);
  
    // Use spread operator to merge profiles
    const mergedProfile = {
      ...profile1,
      ...profile2
    };
  
    console.log("Merged Profile:", mergedProfile);
    return mergedProfile;
  };
  
  // Sample profiles
  const userA = {
    name: "Alice",
    email: "alice@example.com",
    age: 25
  };
  
  const userB = {
    phone: "123-456-7890",
    email: "alice.new@example.com" // This will override email from userA
  };
  
  // Call merge function
  mergeProfiles(userA, userB);
  