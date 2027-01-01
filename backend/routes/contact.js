const express = require('express')
const { body, validationResult } = require('express-validator')
const { sendContactEmail } = require('../services/emailService')
const router = express.Router()

// Contact form submission
router.post(
  '/',
  [
    body('fullName')
      .trim()
      .isLength({ min: 2 })
      .withMessage('Full name must be at least 2 characters long'),
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email address'),
    body('phone')
      .trim()
      .isLength({ min: 10 })
      .withMessage('Phone number must be at least 10 characters long'),
    body('service').optional().isString().trim().isLength({ max: 100 }),
    body('location').optional().isString().trim().isLength({ max: 200 }),
    body('message').optional().isString().trim().isLength({ max: 3000 }),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        })
      }

      const { fullName, email, phone, service, location, message } = req.body

      // Nothing else stores the enquiry, so a failed email is a failed request
      try {
        await sendContactEmail({
          fullName,
          email,
          phone,
          service,
          location,
          message,
        })
      } catch (emailError) {
        return res.status(502).json({
          success: false,
          message: 'Your message could not be sent. Please call us instead.',
        })
      }

      res.status(200).json({
        success: true,
        message:
          'Thank you for contacting us! We will get back to you within 24 hours.',
        data: {
          id: Date.now(),
          fullName,
          email,
          phone,
          submittedAt: new Date().toISOString(),
        },
      })
    } catch (error) {
      console.error('Contact form error:', error)
      res.status(500).json({
        success: false,
        message: 'Failed to submit contact form. Please try again later.',
      })
    }
  }
)

// Get contact information
router.get('/info', (req, res) => {
  res.json({
    success: true,
    data: {
      email: 'info@ardienergy.com',
      phone: '+1 (555) 123-4567',
      address: '123 Energy Street, San Francisco, CA 94105',
      hours: {
        weekdays: '8AM-6PM',
        saturday: '9AM-3PM',
        sunday: 'Closed',
      },
    },
  })
})

module.exports = router
