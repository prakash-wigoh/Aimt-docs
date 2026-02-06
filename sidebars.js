module.exports = {
  tutorialSidebar: [
    'intro',

    {
      type: 'category',
      label: 'Reputation AI',
      collapsible: true,
      collapsed: false,
      items: [
        'reputation ai/overview',

        {
          type: 'category',
          label: 'Analytics',
          items: [
            'reputation ai/analytics/competition-share-of-voice-in-reputation-ai',
            'reputation ai/analytics/request-performance-metrics-multi-locations',
            'reputation ai/analytics/request-performance-metrics-single-location',
          ],
        },

        {
          type: 'category',
          label: 'Reviews',
          items: [
            'reputation ai/reviews/ai-generated-review-responses',
            'reputation ai/reviews/responding-to-reviews',
            'reputation ai/reviews/managing-edited-reviews',
            'reputation ai/reviews/review-matching',
            'reputation ai/reviews/sending-review-requests',
            'reputation ai/reviews/customize-review-widget',
            'reputation ai/reviews/sms-review-requests',
          ],
        },

        {
          type: 'category',
          label: 'Templates',
          items: [
            'reputation ai/templates/industry-specific-review-requests',
            'reputation ai/templates/sms-template-management',
          ],
        },

        {
          type: 'category',
          label: 'Listings',
          items: [
            'reputation ai/listing/authenticate-google-business-profile',
            'reputation ai/listing/citations-page',
            'reputation ai/listing/edit-business-profile',
            'reputation ai/listing/managing-and-updating-listings',
          ],
        },

        'reputation ai/contacts',
        'reputation ai/mentions',
        'reputation ai/nps-overview',
        'reputation ai/settings',
      ],
    },

    {
      type: 'category',
      label: 'WIGOH',
      collapsible: true,
      collapsed: false,
      items: [
        'wigoh/overview',
        'wigoh/buy-product',
        'wigoh/dashboard',
        {
          type: 'category',
          label: 'Features',
          items: [
            'wigoh/features/feature-1',
            'wigoh/features/feature-2',
          ],
        },
      ],
    },

    {
      type: 'category',
      label: 'AIMT',
      collapsible: true,
      collapsed: false,
      items: [
        'aimt/overview',
        'aimt/onboarding',
        {
          type: 'category',
          label: 'Features',
          items: [
            'aimt/features/feature-1',
            'aimt/features/feature-2',
          ],
        },
      ],
    },
  ],
};
