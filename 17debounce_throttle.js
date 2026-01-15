function search(query) {
    console.log("searching for", query);
  }
  
  function searchWithThrottle(fn, delay) {
    let lastCall = 0;
    return function (...args) {
      const currentCall = Date.now();
      if (currentCall - lastCall >= delay) {
        lastCall = currentCall;
        fn(...args);
      }
    };
  }
  
  const res = searchWithThrottle(search, 2000);
  res("sanchi");
  res("sanchi");
  res("sanchi gupta");