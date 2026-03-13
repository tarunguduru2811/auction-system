const userBidMap = new Map<string, number[]>()

export const canPlaceBid = (userId: string) => {

  const now = Date.now()
  const window = 1000 // 1 second
  const maxBids = 5

  const bids = userBidMap.get(userId) || []

  const recentBids = bids.filter(t => now - t < window)

  if (recentBids.length >= maxBids) {
    return false
  }

  recentBids.push(now)

  userBidMap.set(userId, recentBids)

  return true
}