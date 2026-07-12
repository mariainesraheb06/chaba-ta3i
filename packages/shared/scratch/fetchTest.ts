async function getRnadomAdvice(): Promise<void> {
    try {
        const response = await fetch("https://api.adviceslip.com/advice");

        const data = await response.json();

        console.log("Random advice:", data.slip.advice);
    }

    catch(error){
        console.log("Something went wrong:", error);
    }
}

getRnadomAdvice();