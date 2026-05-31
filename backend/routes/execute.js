const express = require('express')
const axios = require('axios')
const router = express.Router()

const languageMap = {
  javascript: 63,
  python: 71,
  cpp: 54,
  java: 62,
}

router.post('/execute', async (req, res) => {
  const { code, language } = req.body

  const languageId = languageMap[language]
  if (!languageId) {
    return res.status(400).json({ error: 'Unsupported language' })
  }

  try {
    const response = await axios.post(
      'https://ce.judge0.com/submissions?base64_encoded=false&wait=true',
      {
        source_code: code,
        language_id: languageId
      }
    )
    res.json({
      output:
        response.data.stdout ||
        response.data.stderr ||
        response.data.compile_output ||
        'No output'
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Execution failed' })
  }
})

module.exports = router