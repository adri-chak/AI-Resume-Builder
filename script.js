async function generateResume() {

  const input =
    document.getElementById("userInput").value;

  const output =
    document.getElementById("output");

  output.innerHTML =
    "⏳ AI is generating your professional resume...";

  try {

    const response = await fetch(
      "http://localhost:3000/generate-resume",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userInput: input
        })
      }
    );

    const data = await response.json();

    if (data.error) {

  output.innerHTML =
    `❌ ${data.error}`;

  return;
}

output.innerHTML = `
<div class="resume-box">
  ${data.resume.replace(/\n/g, "<br>")}
</div>
`;

  } catch (error) {

    console.error(error);

    output.innerHTML =
      "❌ Failed to generate resume.";
  }
}