/*
 * Product Review Form Component
 * A UI-only review submission form for the Product Detail Page.
 */

import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { useIntl } from 'react-intl'
import {
    Box,
    Button,
    Flex,
    Heading,
    Text,
    Stack,
    Textarea,
    Input,
    FormControl,
    FormLabel,
    useColorModeValue,
    Icon,
    HStack,
    VStack,
    Badge,
    Divider,
    Avatar,
    Progress
} from '@chakra-ui/react'

// Star icon component
const StarIcon = ({ filled, half, size = 6, ...props }) => (
    <Icon viewBox="0 0 24 24" boxSize={size} {...props}>
        <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Icon>
)

StarIcon.propTypes = {
    filled: PropTypes.bool,
    half: PropTypes.bool,
    size: PropTypes.number
}

// Interactive Star Rating Component
const StarRating = ({ rating, onRate, size = 7, readonly = false }) => {
    const [hoverRating, setHoverRating] = useState(0)
    const activeColor = useColorModeValue('#F6AD55', '#ECC94B')
    const inactiveColor = useColorModeValue('#E2E8F0', '#4A5568')

    return (
        <HStack spacing={1}>
            {[1, 2, 3, 4, 5].map((star) => (
                <Box
                    key={star}
                    cursor={readonly ? 'default' : 'pointer'}
                    onClick={() => !readonly && onRate(star)}
                    onMouseEnter={() => !readonly && setHoverRating(star)}
                    onMouseLeave={() => !readonly && setHoverRating(0)}
                    transition="transform 0.15s ease"
                    _hover={!readonly ? { transform: 'scale(1.2)' } : {}}
                    color={(hoverRating || rating) >= star ? activeColor : inactiveColor}
                >
                    <StarIcon filled={(hoverRating || rating) >= star} size={size} />
                </Box>
            ))}
        </HStack>
    )
}

StarRating.propTypes = {
    rating: PropTypes.number.isRequired,
    onRate: PropTypes.func,
    size: PropTypes.number,
    readonly: PropTypes.bool
}

// Sample reviews data (static UI demo)
const SAMPLE_REVIEWS = [
    {
        id: 1,
        author: 'Sarah M.',
        rating: 5,
        date: '2026-02-15',
        title: 'Absolutely love it!',
        body: 'This product exceeded my expectations. The quality is top-notch and it fits perfectly. Would definitely recommend to anyone looking for a premium product.',
        helpful: 12,
        verified: true
    },
    {
        id: 2,
        author: 'James K.',
        rating: 4,
        date: '2026-02-10',
        title: 'Great quality, minor sizing issue',
        body: 'Overall a fantastic product. The material feels premium and the design is modern. Runs slightly large, so consider sizing down.',
        helpful: 8,
        verified: true
    },
    {
        id: 3,
        author: 'Emily R.',
        rating: 5,
        date: '2026-01-28',
        title: 'Perfect for everyday use',
        body: 'I have been using this daily for a month now and it still looks brand new. The color hasn\'t faded at all. Very happy with this purchase!',
        helpful: 5,
        verified: false
    }
]

// Rating distribution data
const RATING_DISTRIBUTION = [
    { stars: 5, count: 45, percentage: 60 },
    { stars: 4, count: 20, percentage: 27 },
    { stars: 3, count: 6, percentage: 8 },
    { stars: 2, count: 2, percentage: 3 },
    { stars: 1, count: 2, percentage: 2 }
]

const ProductReviewForm = ({ product }) => {
    const { formatMessage } = useIntl()
    const [rating, setRating] = useState(0)
    const [reviewTitle, setReviewTitle] = useState('')
    const [reviewBody, setReviewBody] = useState('')
    const [nickname, setNickname] = useState('')
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const [showForm, setShowForm] = useState(false)
    const [helpfulMap, setHelpfulMap] = useState({})

    // Colors
    const bgColor = useColorModeValue('white', 'gray.800')
    const cardBg = useColorModeValue('gray.50', 'gray.700')
    const borderColor = useColorModeValue('gray.200', 'gray.600')
    const textColor = useColorModeValue('gray.700', 'gray.200')
    const mutedColor = useColorModeValue('gray.500', 'gray.400')
    const accentColor = useColorModeValue('blue.600', 'blue.300')
    const accentBg = useColorModeValue('blue.50', 'blue.900')
    const starColor = useColorModeValue('#F6AD55', '#ECC94B')
    const successBg = useColorModeValue('green.50', 'green.900')
    const successColor = useColorModeValue('green.600', 'green.300')
    const progressBg = useColorModeValue('gray.100', 'gray.600')
    const progressFill = useColorModeValue('orange.400', 'orange.300')

    const handleSubmit = useCallback(
        (e) => {
            e.preventDefault()
            // UI-only — just show the success state
            setSubmitted(true)
            // Reset after 3 seconds
            setTimeout(() => {
                setSubmitted(false)
                setShowForm(false)
                setRating(0)
                setReviewTitle('')
                setReviewBody('')
                setNickname('')
                setEmail('')
            }, 3000)
        },
        []
    )

    const handleHelpful = useCallback((reviewId) => {
        setHelpfulMap((prev) => ({
            ...prev,
            [reviewId]: !prev[reviewId]
        }))
    }, [])

    const overallRating = 4.5
    const totalReviews = 75

    return (
        <Box
            id="product-reviews-section"
            bg={bgColor}
            borderRadius="xl"
            border="1px solid"
            borderColor={borderColor}
            overflow="hidden"
        >
            {/* Section Header */}
            <Box
                bg={cardBg}
                px={{ base: 4, md: 8 }}
                py={6}
                borderBottom="1px solid"
                borderColor={borderColor}
            >
                <Flex
                    justify="space-between"
                    align={{ base: 'flex-start', md: 'center' }}
                    direction={{ base: 'column', md: 'row' }}
                    gap={4}
                >
                    <Box>
                        <Heading as="h2" fontSize={{ base: 'xl', md: '2xl' }} mb={1}>
                            {formatMessage({
                                defaultMessage: 'Customer Reviews',
                                id: 'product_review.heading.customer_reviews'
                            })}
                        </Heading>
                        <HStack spacing={3} align="center">
                            <StarRating rating={Math.round(overallRating)} readonly size={5} />
                            <Text fontWeight="bold" fontSize="lg" color={textColor}>
                                {overallRating}
                            </Text>
                            <Text color={mutedColor} fontSize="sm">
                                {formatMessage(
                                    {
                                        defaultMessage: 'Based on {count} reviews',
                                        id: 'product_review.text.based_on_reviews'
                                    },
                                    { count: totalReviews }
                                )}
                            </Text>
                        </HStack>
                    </Box>
                    <Button
                        id="write-review-btn"
                        colorScheme="blue"
                        size="md"
                        px={8}
                        borderRadius="full"
                        fontWeight="semibold"
                        onClick={() => setShowForm(!showForm)}
                        _hover={{
                            transform: 'translateY(-1px)',
                            boxShadow: 'md'
                        }}
                        transition="all 0.2s"
                    >
                        {showForm
                            ? formatMessage({
                                defaultMessage: 'Cancel',
                                id: 'product_review.button.cancel'
                            })
                            : formatMessage({
                                defaultMessage: 'Write a Review',
                                id: 'product_review.button.write_review'
                            })}
                    </Button>
                </Flex>
            </Box>

            <Box px={{ base: 4, md: 8 }} py={6}>
                <Stack direction={{ base: 'column', lg: 'row' }} spacing={8}>
                    {/* Rating Distribution */}
                    <Box minW={{ lg: '280px' }} flexShrink={0}>
                        <Text fontWeight="semibold" mb={4} color={textColor}>
                            {formatMessage({
                                defaultMessage: 'Rating Breakdown',
                                id: 'product_review.text.rating_breakdown'
                            })}
                        </Text>
                        <VStack spacing={2} align="stretch">
                            {RATING_DISTRIBUTION.map(({ stars, count, percentage }) => (
                                <HStack key={stars} spacing={3}>
                                    <HStack spacing={1} minW="60px">
                                        <Text fontSize="sm" color={mutedColor} fontWeight="medium">
                                            {stars}
                                        </Text>
                                        <StarIcon filled size={3.5} color={starColor} />
                                    </HStack>
                                    <Box flex={1} position="relative">
                                        <Progress
                                            value={percentage}
                                            size="sm"
                                            borderRadius="full"
                                            bg={progressBg}
                                            sx={{
                                                '& > div': {
                                                    background: progressFill,
                                                    borderRadius: 'full'
                                                }
                                            }}
                                        />
                                    </Box>
                                    <Text
                                        fontSize="xs"
                                        color={mutedColor}
                                        minW="30px"
                                        textAlign="right"
                                    >
                                        {count}
                                    </Text>
                                </HStack>
                            ))}
                        </VStack>
                    </Box>

                    <Divider
                        orientation="vertical"
                        display={{ base: 'none', lg: 'block' }}
                        h="auto"
                    />
                    <Divider display={{ base: 'block', lg: 'none' }} />

                    {/* Reviews List */}
                    <Box flex={1}>
                        {/* Write Review Form */}
                        {showForm && (
                            <Box
                                mb={6}
                                p={6}
                                bg={submitted ? successBg : accentBg}
                                borderRadius="xl"
                                border="1px solid"
                                borderColor={submitted ? successColor : accentColor}
                                transition="all 0.3s ease"
                            >
                                {submitted ? (
                                    <VStack spacing={3} py={4}>
                                        <Box
                                            w="60px"
                                            h="60px"
                                            borderRadius="full"
                                            bg={successColor}
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                        >
                                            <Text fontSize="2xl" color="white">
                                                ✓
                                            </Text>
                                        </Box>
                                        <Heading size="md" color={successColor}>
                                            {formatMessage({
                                                defaultMessage: 'Thank you for your review!',
                                                id: 'product_review.heading.thank_you'
                                            })}
                                        </Heading>
                                        <Text color={mutedColor} textAlign="center">
                                            {formatMessage({
                                                defaultMessage:
                                                    'Your review has been submitted and will be published after moderation.',
                                                id: 'product_review.text.submitted_message'
                                            })}
                                        </Text>
                                    </VStack>
                                ) : (
                                    <form onSubmit={handleSubmit}>
                                        <VStack spacing={5} align="stretch">
                                            <Heading size="sm" color={textColor}>
                                                {formatMessage({
                                                    defaultMessage: 'Share Your Experience',
                                                    id: 'product_review.heading.share_experience'
                                                })}
                                            </Heading>

                                            {/* Star Rating */}
                                            <FormControl isRequired>
                                                <FormLabel
                                                    fontSize="sm"
                                                    fontWeight="semibold"
                                                    color={textColor}
                                                >
                                                    {formatMessage({
                                                        defaultMessage: 'Your Rating',
                                                        id: 'product_review.label.your_rating'
                                                    })}
                                                </FormLabel>
                                                <HStack spacing={3} align="center">
                                                    <StarRating
                                                        rating={rating}
                                                        onRate={setRating}
                                                        size={8}
                                                    />
                                                    {rating > 0 && (
                                                        <Badge
                                                            colorScheme="orange"
                                                            borderRadius="full"
                                                            px={3}
                                                            py={1}
                                                            fontSize="xs"
                                                        >
                                                            {rating === 1 && 'Poor'}
                                                            {rating === 2 && 'Fair'}
                                                            {rating === 3 && 'Good'}
                                                            {rating === 4 && 'Very Good'}
                                                            {rating === 5 && 'Excellent'}
                                                        </Badge>
                                                    )}
                                                </HStack>
                                            </FormControl>

                                            {/* Nickname & Email */}
                                            <Stack
                                                direction={{ base: 'column', md: 'row' }}
                                                spacing={4}
                                            >
                                                <FormControl isRequired>
                                                    <FormLabel
                                                        fontSize="sm"
                                                        fontWeight="semibold"
                                                        color={textColor}
                                                    >
                                                        {formatMessage({
                                                            defaultMessage: 'Nickname',
                                                            id: 'product_review.label.nickname'
                                                        })}
                                                    </FormLabel>
                                                    <Input
                                                        id="review-nickname"
                                                        value={nickname}
                                                        onChange={(e) =>
                                                            setNickname(e.target.value)
                                                        }
                                                        placeholder={formatMessage({
                                                            defaultMessage: 'Enter your nickname',
                                                            id: 'product_review.placeholder.nickname'
                                                        })}
                                                        bg={bgColor}
                                                        borderRadius="lg"
                                                        borderColor={borderColor}
                                                        _focus={{
                                                            borderColor: accentColor,
                                                            boxShadow: `0 0 0 1px ${accentColor}`
                                                        }}
                                                    />
                                                </FormControl>
                                                <FormControl isRequired>
                                                    <FormLabel
                                                        fontSize="sm"
                                                        fontWeight="semibold"
                                                        color={textColor}
                                                    >
                                                        {formatMessage({
                                                            defaultMessage: 'Email',
                                                            id: 'product_review.label.email'
                                                        })}
                                                    </FormLabel>
                                                    <Input
                                                        id="review-email"
                                                        type="email"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        placeholder={formatMessage({
                                                            defaultMessage: 'Enter your email',
                                                            id: 'product_review.placeholder.email'
                                                        })}
                                                        bg={bgColor}
                                                        borderRadius="lg"
                                                        borderColor={borderColor}
                                                        _focus={{
                                                            borderColor: accentColor,
                                                            boxShadow: `0 0 0 1px ${accentColor}`
                                                        }}
                                                    />
                                                </FormControl>
                                            </Stack>

                                            {/* Review Title */}
                                            <FormControl isRequired>
                                                <FormLabel
                                                    fontSize="sm"
                                                    fontWeight="semibold"
                                                    color={textColor}
                                                >
                                                    {formatMessage({
                                                        defaultMessage: 'Review Title',
                                                        id: 'product_review.label.review_title'
                                                    })}
                                                </FormLabel>
                                                <Input
                                                    id="review-title"
                                                    value={reviewTitle}
                                                    onChange={(e) =>
                                                        setReviewTitle(e.target.value)
                                                    }
                                                    placeholder={formatMessage({
                                                        defaultMessage:
                                                            'Summarize your experience',
                                                        id: 'product_review.placeholder.review_title'
                                                    })}
                                                    bg={bgColor}
                                                    borderRadius="lg"
                                                    borderColor={borderColor}
                                                    _focus={{
                                                        borderColor: accentColor,
                                                        boxShadow: `0 0 0 1px ${accentColor}`
                                                    }}
                                                />
                                            </FormControl>

                                            {/* Review Body */}
                                            <FormControl isRequired>
                                                <FormLabel
                                                    fontSize="sm"
                                                    fontWeight="semibold"
                                                    color={textColor}
                                                >
                                                    {formatMessage({
                                                        defaultMessage: 'Your Review',
                                                        id: 'product_review.label.your_review'
                                                    })}
                                                </FormLabel>
                                                <Textarea
                                                    id="review-body"
                                                    value={reviewBody}
                                                    onChange={(e) =>
                                                        setReviewBody(e.target.value)
                                                    }
                                                    placeholder={formatMessage({
                                                        defaultMessage:
                                                            'Tell us what you liked or disliked about this product...',
                                                        id: 'product_review.placeholder.your_review'
                                                    })}
                                                    minH="120px"
                                                    resize="vertical"
                                                    bg={bgColor}
                                                    borderRadius="lg"
                                                    borderColor={borderColor}
                                                    _focus={{
                                                        borderColor: accentColor,
                                                        boxShadow: `0 0 0 1px ${accentColor}`
                                                    }}
                                                />
                                                <Text fontSize="xs" color={mutedColor} mt={1}>
                                                    {reviewBody.length}/500{' '}
                                                    {formatMessage({
                                                        defaultMessage: 'characters',
                                                        id: 'product_review.text.characters'
                                                    })}
                                                </Text>
                                            </FormControl>

                                            {/* Submit Button */}
                                            <Flex justify="flex-end" gap={3}>
                                                <Button
                                                    variant="ghost"
                                                    onClick={() => setShowForm(false)}
                                                    borderRadius="full"
                                                >
                                                    {formatMessage({
                                                        defaultMessage: 'Cancel',
                                                        id: 'product_review.button.cancel'
                                                    })}
                                                </Button>
                                                <Button
                                                    id="submit-review-btn"
                                                    type="submit"
                                                    colorScheme="blue"
                                                    borderRadius="full"
                                                    px={8}
                                                    isDisabled={
                                                        !rating ||
                                                        !reviewTitle ||
                                                        !reviewBody ||
                                                        !nickname ||
                                                        !email
                                                    }
                                                    _hover={{
                                                        transform: 'translateY(-1px)',
                                                        boxShadow: 'md'
                                                    }}
                                                    transition="all 0.2s"
                                                >
                                                    {formatMessage({
                                                        defaultMessage: 'Submit Review',
                                                        id: 'product_review.button.submit_review'
                                                    })}
                                                </Button>
                                            </Flex>
                                        </VStack>
                                    </form>
                                )}
                            </Box>
                        )}

                        {/* Existing Reviews */}
                        <VStack spacing={4} align="stretch">
                            <Text fontWeight="semibold" color={textColor}>
                                {formatMessage(
                                    {
                                        defaultMessage: 'Showing {count} reviews',
                                        id: 'product_review.text.showing_reviews'
                                    },
                                    { count: SAMPLE_REVIEWS.length }
                                )}
                            </Text>

                            {SAMPLE_REVIEWS.map((review) => (
                                <Box
                                    key={review.id}
                                    p={5}
                                    bg={cardBg}
                                    borderRadius="xl"
                                    border="1px solid"
                                    borderColor={borderColor}
                                    transition="all 0.2s"
                                    _hover={{
                                        borderColor: accentColor,
                                        boxShadow: 'sm'
                                    }}
                                >
                                    <Flex justify="space-between" align="flex-start" mb={3}>
                                        <HStack spacing={3}>
                                            <Avatar
                                                size="sm"
                                                name={review.author}
                                                bg={accentColor}
                                                color="white"
                                            />
                                            <Box>
                                                <HStack spacing={2}>
                                                    <Text
                                                        fontWeight="semibold"
                                                        fontSize="sm"
                                                        color={textColor}
                                                    >
                                                        {review.author}
                                                    </Text>
                                                    {review.verified && (
                                                        <Badge
                                                            colorScheme="green"
                                                            fontSize="2xs"
                                                            borderRadius="full"
                                                            px={2}
                                                        >
                                                            {formatMessage({
                                                                defaultMessage: 'Verified Purchase',
                                                                id: 'product_review.badge.verified'
                                                            })}
                                                        </Badge>
                                                    )}
                                                </HStack>
                                                <Text fontSize="xs" color={mutedColor}>
                                                    {new Date(review.date).toLocaleDateString(
                                                        'en-US',
                                                        {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric'
                                                        }
                                                    )}
                                                </Text>
                                            </Box>
                                        </HStack>
                                        <StarRating
                                            rating={review.rating}
                                            readonly
                                            size={4}
                                        />
                                    </Flex>

                                    <Text fontWeight="semibold" fontSize="md" mb={2} color={textColor}>
                                        {review.title}
                                    </Text>
                                    <Text fontSize="sm" color={mutedColor} lineHeight="tall" mb={3}>
                                        {review.body}
                                    </Text>

                                    <Flex align="center" gap={2}>
                                        <Button
                                            size="xs"
                                            variant={helpfulMap[review.id] ? 'solid' : 'outline'}
                                            colorScheme={helpfulMap[review.id] ? 'blue' : 'gray'}
                                            borderRadius="full"
                                            onClick={() => handleHelpful(review.id)}
                                            leftIcon={
                                                <Text fontSize="xs">
                                                    {helpfulMap[review.id] ? '👍' : '👍'}
                                                </Text>
                                            }
                                        >
                                            {formatMessage({
                                                defaultMessage: 'Helpful',
                                                id: 'product_review.button.helpful'
                                            })}{' '}
                                            ({review.helpful + (helpfulMap[review.id] ? 1 : 0)})
                                        </Button>
                                    </Flex>
                                </Box>
                            ))}
                        </VStack>
                    </Box>
                </Stack>
            </Box>
        </Box>
    )
}

ProductReviewForm.propTypes = {
    product: PropTypes.object
}

export default ProductReviewForm
