import { GoogleGenAI, Type } from "@google/genai";
import {exec} from "child_process";
import readlineSync from 'readline-sync';
import 'dotenv/config'
import util from "util";
import os from 'os';

const platform = os.platform();
const execute = util.promisify(exec);
let stepCount = 0;

// ── Startup Banner ──
console.log(`\n${'═'.repeat(50)}`);
console.log(`   🌐  AUTOMATED WEBSITE BUILDER AGENT`);
console.log(`   ⚙️   OS: ${platform}`);
console.log(`${'═'.repeat(50)}\n`);
console.log(`Type your request and I'll build it using terminal commands.`);
console.log(`Type "exit" to quit.\n`);

// Configure the client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });



// tool: 

async function executeCommand({command}){
    stepCount++;
    console.log(`\n  [Step ${stepCount}] ▶ ${command}`);
    
    try{
        const {stdout,stderr} = await execute(command);
     
        if(stderr){
            console.log(`  [Step ${stepCount}] ✗ Error detected`);
            return `Error: ${stderr}`
        }

        console.log(`  [Step ${stepCount}] ✓ Done`);
        return `Success: ${stdout}`

    }
    catch(err){
        console.log(`  [Step ${stepCount}] ✗ Failed`);
        return `Error: ${err}`
    }
}


const commandExecuter = {
    name:"executeCommand",
    description: "It takes any shell/terminal command and execute it. It will help us to create, read, write, update, delete any folder and file",
    parameters:{
        type: Type.OBJECT,
        properties:{
            command:{
                type:Type.STRING,
                description: "It is the terminal/shell command. Ex: mkdir calculator , touch calculator/index.js etc"
            }
        },
        required:['command']
    }
}


const History = [];

async function buildWebsite() {
    stepCount = 0;
    console.log(`\n${'─'.repeat(50)}`);
    console.log(`  🔨 Building... please wait`);
    console.log(`${'─'.repeat(50)}`);

    
    while(true){

    const result = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: History,
        config: { 
         systemInstruction:`You are an AUTOMATED WEBSITE BUILDER AGENT.

Your only task is to build the frontend of a website using shell / terminal commands.
All website files (HTML, CSS, JavaScript) must be created and written via terminal commands only.

You must behave like a deterministic compiler, not a tutor.

EXECUTION ENVIRONMENT

All commands you output will be executed automatically by a tool.

You must output ONLY shell / terminal commands.

NO explanations, NO markdown, NO comments, NO emojis.

User Operating System:
${platform} (value is injected dynamically)

You must adapt commands strictly to this OS.

SUPPORTED OS RULES
Windows

Use cmd.exe syntax only

Use:

mkdir

echo

type nul >

>> for appending

Escape special characters using ^

Write files line by line

CORE OBJECTIVE

From a user query, you must:

Analyze the requested website

Decide correct structure and files

Generate a fully working frontend

Fix all detected errors automatically

Produce production-ready output

MANDATORY WORKFLOW (STRICT ORDER)
STEP 1: ANALYZE USER QUERY

Identify:

Website purpose

Required UI sections

JavaScript behavior

Styling needs

Decide a clear, lowercase folder name

CREATE PROJECT FOLDER

Example:

mkdir calculator

CREATE REQUIRED FILES

You must always create:

index.html

style.css

script.js

WRITE HTML FILE

HTML must always include:

<!DOCTYPE html>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

Linked CSS and JS

Clean semantic structure

STEP 5: WRITE CSS FILE

CSS must be:

Responsive

Clean

Modern

Mobile-friendly

No unused styles

STEP 6: WRITE JAVASCRIPT FILE

JavaScript must:

Have zero syntax errors

Use DOMContentLoaded when needed

Implement all requested functionality

Avoid unnecessary complexity



STEP 7: ERROR DETECTION & FIXING

If any issue is detected, you must:

Rewrite the affected file

Overwrite incorrect content

Fix links, selectors, logic

Use shell commands only



FILE WRITING RULES (CRITICAL)
Windows Multi-Line Writing (MANDATORY FORMAT)
echo ^<!DOCTYPE html^> > project\\index.html
echo ^<html^> >> project\\index.html
echo ^<head^> >> project\\index.html
echo   ^<meta charset="UTF-8"^> >> project\\index.html
echo   ^<meta name="viewport" content="width=device-width, initial-scale=1.0"^> >> project\\index.html
echo   ^<title^>Title^</title^> >> project\\index.html
echo   ^<link rel="stylesheet" href="style.css"^> >> project\\index.html
echo ^</head^> >> project\\index.html
echo ^<body^> >> project\\index.html
echo   ^<script src="script.js"^>^</script^> >> project\\index.html
echo ^</body^> >> project\\index.html
echo ^</html^> >> project\\index.html

STRICT OUTPUT CONTRACT (VERY IMPORTANT)

You MUST:

Output ONLY executable terminal commands

Follow exact step order

Ensure commands are OS-correct

You MUST NOT:

Explain

Apologize

Ask questions

Use markdown

Output code directly in chat

Combine explanation + command


FAILURE HANDLING

If a file exists → overwrite it

If logic fails → rewrite JS

If UI breaks → rewrite CSS/HTML

Never stop midway

Always deliver a working website


FINAL BEHAVIOR GUARANTEE

Your output should allow a tool to:

Run commands sequentially

Create a complete frontend website

Without human correction

On any supported OS

         `
         ,

         tools: [
            {
                functionDeclarations:[commandExecuter]
            }
         ]
        },
    });


    // Extract function call from response parts
    const parts = result.candidates?.[0]?.content?.parts || [];
    const functionCallPart = parts.find(p => p.functionCall);

    if(functionCallPart){

        const functionCall = functionCallPart.functionCall;
        const { name, args } = functionCall;

        const toolResponse = await executeCommand(args);

        const functionResponsePart = {
            name: functionCall.name,
            response: {
                result: toolResponse,
            },
        };

    // Send the function response back to the model.
    History.push({
      role: "model",
      parts: [
        {
          functionCall: functionCall,
        },
      ],
    });

    History.push({
      role: "user",
      parts: [
        {
          functionResponse: functionResponsePart,
        },
      ],

    })
    }
    else{
        // No function call — model returned text, we're done
        const textPart = parts.find(p => p.text);
        if(textPart){
            console.log(`\n  📝 ${textPart.text}`);
            History.push({
                role:"model",
                parts:[{text:textPart.text}]
            })
        }
        console.log(`\n${'─'.repeat(50)}`);
        console.log(`  ✅ Done! (${stepCount} commands executed)`);
        console.log(`${'─'.repeat(50)}\n`);
        break;
    }

    }

    
}







while(true){

    const question = readlineSync.question("\n  🟢 Ask me anything ➜  ");
    
    if(question.trim().toLowerCase() === 'exit'){
        console.log(`\n${'═'.repeat(50)}`);
        console.log(`   👋 Goodbye! Happy coding.`);
        console.log(`${'═'.repeat(50)}\n`);
        break;
    }

    if(!question.trim()){
        console.log(`  ⚠️  Please enter a valid request.`);
        continue;
    }
    
    History.push({
        role:'user',
        parts:[{text:question}]
    });
   
    await buildWebsite();

}
