import {test} from "@playwright/test";

test.describe("User Story", () => {

    test.beforeAll(async () => {
        console.log("Before All test cases");
    });

    test.afterAll(async () => {
      console.log("After All test cases");
    });

    test.beforeEach(async () => {
        console.log("Before Each is executed");
    });

    test.afterEach(async () => {
        console.log("After Each is executed");
    });

    test("Test Case 1", async () => {
        console.log("Test Case 1 is executed");
    });

    test("Test Case 2", async () => {
        console.log("Test Case 2 is executed");
    });

    test("Test Case 3", async () => {
        console.log("Test Case 3 is executed");
    });


});