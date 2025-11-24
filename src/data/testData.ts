/**
 * Test data for DEMO WEB SHOP automation tests
 */

export const TestData = {
  // User information
  testUser: {
    valid: {
      //gender: "gender-male",
      firstName: "Pham",
      lastName: "Thanh Tra",
      email: "tra11@gmail.com",
      password: "Aa@123456",
      confirmPassword: "Aa@123456",
    },
    invalidEmail: {
      //gender: "gender-male",
      firstName: "Pham",
      lastName: "Thanh Tra",
      email: "tra1",
      password: "Aa@123456",
      confirmPassword: "Aa@123456",
    },
    invalidPassword: {
      // gender: "gender-male",
      firstName: "Pham",
      lastName: "Thanh Tra",
      email: "tra12@gmail.com",
      password: "A",
      confirmPassword: "AA",
    },
    invalidPasswordNotMatch: {
      // gender: "gender-male",
      firstName: "Pham",
      lastName: "Thanh Tra",
      email: "tra13@gmail.com",
      password: "A@123456",
      confirmPassword: "Aa@123456",
    },
    invalidEmailExist: {
      // gender: "gender-male",
      firstName: "Pham",
      lastName: "Thanh Tra",
      email: "tra1@gmail.com",
      password: "Aa@123456",
      confirmPassword: "Aa@123456",
    },
  },

  // Sort options
  sortBy: {
    position: "Position",
    nameAtoZ: "Name: A to Z",
    nameZtoA: "Name: Z to A",
    priceLowToHigh: "Price: Low to High",
    createOn: "Created on",
  },

  // Display options
  displayOption: {
    valueIs4: "4",
    valueIs8: "8",
    valueIs12: "12",
  },

  // View as options
  viewAs: {
    grid: "Grid",
    list: "List",
  },
};

export default TestData;
