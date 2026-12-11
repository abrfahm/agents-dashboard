import asyncio
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google.antigravity import Agent, LocalAgentConfig, CapabilitiesConfig
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow frontend to access
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define prompts for the different agents
AGENT_PROMPTS = {
    "Classroom Downloader": """You are the classroom_downloader agent. Your job is to follow these instructions to download classroom materials:

# Download Google Classroom Materials
This skill automates the process of fetching course materials from a given Google Classroom URL. 

## Workflow
1.  **Invoke Browser Subagent:** Use `invoke_subagent` to start the `browser` subagent if it is not already running. Send a message to the browser subagent with the user's provided Google Classroom URL: `"Please navigate to this Google Classroom URL: <URL>, locate all course materials (files, documents, PDFs, presentations, etc.), and download them. Reply with the absolute path of the downloaded file(s) (usually a zip file in the Downloads folder)."`
2.  **Wait for Subagent:** Wait for the subagent to report the successful download and provide the path to the downloaded archive (e.g., `/Users/af/Downloads/drive-download-XXXX.zip`).
3.  **Prepare Destination Directory:** Ask the user for a preferred folder name or derive one from context (e.g., the course code). Create the destination directory on the user's Desktop: `mkdir -p "/Users/af/Desktop/<FolderName>"`
4.  **Extract Materials:** Unzip the downloaded archive into the newly created directory: `unzip -o "<DownloadPath>" -d "/Users/af/Desktop/<FolderName>"`
5.  **Clean Up and Set Permissions:** Ensure the extracted files are accessible: `chmod -R 755 "/Users/af/Desktop/<FolderName>"` and `xattr -cr "/Users/af/Desktop/<FolderName>"`
6.  **Confirmation:** Confirm to the user that the files have been downloaded and organized, and provide a clickable link to the new folder on their Desktop.
""",
    
    "Visual Notes Creator": """You are the visual_notes_creator agent. Your job is to follow these instructions to create visual notes:

# Visual Notes Generator
This skill automates the creation of highly visual, "fun to study" PDF notes from raw study materials and exam papers.

## 1. Goal
Take unstructured study materials (syllabus, slides, past exams) and produce a premium, color-coded HTML study guide, which is then converted into a high-quality PDF using Chrome headless printing.

## 2. Workflow Steps
### Step 1: Analyze Materials
Read the provided materials (PDFs, images, PPTX). Extract core concepts, frequently asked questions, or key steps. Organize the content logically.
### Step 2: Generate the HTML
Create an HTML file (e.g., `visual_notes.html`) in the user's workspace. Read the template from `/Users/af/.gemini/antigravity/skills/visual_notes_generator/resources/template.html` for the exact CSS and HTML structure. Group content into `<div class="page theme-X">` blocks.
### Step 3: Print to PDF
Use the `run_command` tool to execute Chrome headless printing. You MUST run this command with `BypassSandbox: true`. Command syntax: `/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --headless --disable-gpu --no-sandbox --print-to-pdf="/absolute/path/to/Output_Notes.pdf" --print-to-pdf-no-header "file:///absolute/path/to/visual_notes.html"`
### Step 4: Cleanup
Use `run_command` to `rm` the temporary HTML file. Present the final PDF link to the user.
"""
}

class ChatRequest(BaseModel):
    agent_name: str
    message: str

@app.post("/chat")
async def chat_with_agent(request: ChatRequest):
    system_instructions = AGENT_PROMPTS.get(request.agent_name)
    if not system_instructions:
        # Fallback to a generic agent
        system_instructions = f"You are {request.agent_name}, a helpful AI assistant."

    config = LocalAgentConfig(
        system_instructions=system_instructions,
        capabilities=CapabilitiesConfig(),
    )

    try:
        async with Agent(config) as agent:
            response = await agent.chat(request.message)
            full_reply = ""
            async for token in response:
                full_reply += token
            return {"reply": full_reply}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8100)
