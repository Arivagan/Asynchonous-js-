"use strict";

(function () {
  const initialPlaygroundCode = `console.log("Hello, Arivagan!");

setTimeout(() => {
  console.log("This message appears later.");
}, 1000);

console.log("JavaScript continues running.");`;

  const demoCode = {
    sync: `console.log("First");
console.log("Second");
console.log("Third");`,

    async: `console.log("First");
setTimeout(() => {
  console.log("Second");
}, 1000);
console.log("Third");`,

    nonblocking: `console.log("Request started");
setTimeout(() => {
  console.log("Request finished");
}, 1500);
console.log("The page can continue working");`,

    callback: `function greet(name, callback) {
  console.log("Hello, " + name);
  callback();
}

function showMessage() {
  console.log("Welcome to JavaScript!");
}

greet("Arivagan", showMessage);`,

    callbackHell: `function firstStep(callback) {
  setTimeout(() => {
    console.log("First step completed");
    callback();
  }, 500);
}

function secondStep(callback) {
  setTimeout(() => {
    console.log("Second step completed");
    callback();
  }, 500);
}

function thirdStep() {
  console.log("Third step completed");
}

firstStep(() => {
  secondStep(() => {
    thirdStep();
  });
});`,

    promiseSuccess: `const order = new Promise((resolve, reject) => {
  const pizzaAvailable = true;

  if (pizzaAvailable) {
    resolve("Your pizza is ready!");
  } else {
    reject(new Error("Pizza is not available."));
  }
});

order.then((message) => {
  console.log(message);
}).catch((error) => {
  console.log(error.message);
});`,

    promiseFailure: `const order = new Promise((resolve, reject) => {
  const pizzaAvailable = false;

  if (pizzaAvailable) {
    resolve("Your pizza is ready!");
  } else {
    reject(new Error("Pizza is not available."));
  }
});

order.then((message) => {
  console.log(message);
}).catch((error) => {
  console.log(error.message);
});`,

    promiseMethods: `Promise.resolve("Login successful")
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  })
  .finally(() => {
    console.log("Login process finished");
  });`,

    promiseChain: `Promise.resolve(10)
  .then((number) => {
    console.log("Starting value:", number);
    return number * 2;
  })
  .then((result) => {
    console.log("After multiplication:", result);
    return result + 5;
  })
  .then((finalResult) => {
    console.log("Final result:", finalResult);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });`,

    asyncAwait: `function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data loaded!");
    }, 1000);
  });
}

async function displayData() {
  console.log("Loading...");
  const result = await getData();
  console.log(result);
}

displayData();
console.log("Other code can run here.");`,

    errorHandling: `function checkLogin() {
  return new Promise((resolve, reject) => {
    const loginSuccessful = false;

    if (loginSuccessful) {
      resolve("Login successful!");
    } else {
      reject(new Error("Invalid username or password."));
    }
  });
}

async function login() {
  try {
    const message = await checkLogin();
    console.log(message);
  } catch (error) {
    console.log("Login error:", error.message);
  } finally {
    console.log("Login attempt finished.");
  }
}

login();`,

    fetchUsers: `async function loadUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.log("Could not load users:", error.message);
  }
}

loadUsers();`,

    callStack: `function third() {
  console.log("Inside third");
}

function second() {
  third();
  console.log("Inside second");
}

function first() {
  second();
  console.log("Inside first");
}

first();`,

    eventLoop: `console.log("A");

setTimeout(() => {
  console.log("B - Task");
}, 0);

Promise.resolve().then(() => {
  console.log("C - Microtask");
});

console.log("D");`
  };

  function formatValue(value) {
    if (typeof value === "string") return value;
    if (value instanceof Error) return value.name + ": " + value.message;
    if (typeof value === "undefined") return "undefined";
    try {
      return JSON.stringify(value, null, 2) ?? String(value);
    } catch (_error) {
      return String(value);
    }
  }

  function createConsoleWriter(outputElement) {
    return {
      log: (...values) => {
        outputElement.textContent += values.map(formatValue).join(" ") + "\n";
      },
      info: (...values) => {
        outputElement.textContent += values.map(formatValue).join(" ") + "\n";
      },
      warn: (...values) => {
        outputElement.textContent += "Warning: " + values.map(formatValue).join(" ") + "\n";
      },
      error: (...values) => {
        outputElement.textContent += "Error: " + values.map(formatValue).join(" ") + "\n";
      },
      table: (value) => {
        outputElement.textContent += formatValue(value) + "\n";
      },
      clear: () => {
        outputElement.textContent = "";
      }
    };
  }

  function runCode(code, outputElement) {
    outputElement.textContent = "";
    const capturedConsole = createConsoleWriter(outputElement);

    try {
      // The playground is intended for learner-written local practice code.
      // Function executes the entered code in the current page's global environment.
      // Asynchronous callbacks can continue writing to this output after this function returns.
      const execute = new Function("console", code);
      execute(capturedConsole);
    } catch (error) {
      capturedConsole.error(error);
    }
  }

  document.querySelectorAll("button[data-run]").forEach((button) => {
    button.addEventListener("click", () => {
      const demoName = button.dataset.run;
      const code = demoCode[demoName];
      const output = document.getElementById("output-" + demoName) ||
        document.getElementById("output-promise");

      if (!code || !output) {
        return;
      }

      output.textContent = "";
      runCode(code, output);
    });
  });

  const editor = document.getElementById("codeEditor");
  const customOutput = document.getElementById("customOutput");
  const runCustomCodeButton = document.getElementById("runCustomCode");
  const clearCustomOutputButton = document.getElementById("clearCustomOutput");
  const resetCustomCodeButton = document.getElementById("resetCustomCode");

  if (editor && customOutput && runCustomCodeButton) {
    runCustomCodeButton.addEventListener("click", () => {
      runCode(editor.value, customOutput);
    });
  }

  if (clearCustomOutputButton && customOutput) {
    clearCustomOutputButton.addEventListener("click", () => {
      customOutput.textContent = "";
    });
  }

  if (resetCustomCodeButton && editor && customOutput) {
    resetCustomCodeButton.addEventListener("click", () => {
      editor.value = initialPlaygroundCode;
      customOutput.textContent = "Your output will appear here.";
    });
  }
})();
