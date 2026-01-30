import * as core from "@actions/core";

async function run() {
    try{
        console.log("Starting the action...");
        core.info("Starting the action...");
        const githubToken = core.getInput("github-token");
        const firecrawlApiKey = core.getInput("firecrawl-api-key");
        const geminiApiKey = core.getInput("gemini-api-key");


    }catch(error: any){
        core.setFailed(error instanceof Error ? error.message : "An unknown error occurred");
    }finally{
        core.info("Action completed");
    }
}

run();
