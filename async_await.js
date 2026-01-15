const myAsyncFunction = async () => {
    console.log("Inside async function, before promise...");
    try {
      const result = await myPromise;
      console.log("Promise resolved with:", result); 
      return result;
    } catch (error) {
      console.error("Promise rejected with:", error);
    } finally {
      console.log("Async function finished.");
    }
  };
  
  // Calling an async function
  myAsyncFunction();
  console.log("Code after calling async function continues to run.");